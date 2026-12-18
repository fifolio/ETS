import { create } from "zustand"

import { toAuthError } from "~lib/auth/to-auth-error"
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
    if ("error" in response) set({ status: "loggedOut", error: toAuthError(response.error) })
    else set({ ...fromAuthState(response.data), error: null })
  },

  login: async (email, password) => {
    set({ busy: true, error: null })
    const response = await sendToBackground<AuthState>({ type: "login", email, password })
    if ("error" in response) set({ busy: false, error: toAuthError(response.error) })
    else set({ ...fromAuthState(response.data), busy: false })
  },

  logout: async () => {
    set({ busy: true })
    const response = await sendToBackground<AuthState>({ type: "logout" })
    set({
      ...("error" in response ? {} : fromAuthState(response.data)),
      busy: false
    })
  }
}))