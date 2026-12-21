import { create } from "zustand"

import { SESSION_CHANGED_EVENT } from "~constants/page-events"
import { toAuthError } from "~lib/auth/to-auth-error"
import { announce } from "~lib/events/announce"
import { sendToBackground } from "~lib/messaging/send-to-background"
import type { AuthState, AuthStoreActions, AuthStoreState } from "~types/auth"

import { fromAuthState } from "./from-auth-state"

export const useAuthStore = create<AuthStoreState & AuthStoreActions>((set) => ({
  status: "loading",
  email: "",
  registered: false,
  error: null,
  busy: false,

  refresh: async () => {
    const response = await sendToBackground<AuthState>({ type: "auth-state" })
    if (response.ok === true) set({ ...fromAuthState(response.data), error: null })
    else set({ status: "loggedOut", error: toAuthError(response.error) })
  },

  login: async (email, password) => {
    set({ busy: true, error: null })
    const response = await sendToBackground<AuthState>({ type: "login", email, password })
    if (response.ok === true) {
      set({ ...fromAuthState(response.data), busy: false })
      announce(SESSION_CHANGED_EVENT)
    } else {
      set({ busy: false, error: toAuthError(response.error) })
    }
  },

  logout: async () => {
    set({ busy: true })
    const response = await sendToBackground<AuthState>({ type: "logout" })
    set({ ...(response.ok ? fromAuthState(response.data) : {}), busy: false })
    if (response.ok) announce(SESSION_CHANGED_EVENT)
  }
}))