import type { AuthState, AuthStoreState } from "~types/auth"

export function fromAuthState(state: AuthState): Pick<AuthStoreState, "status" | "email" | "registered"> {
  return {
    status: state.loggedIn ? "loggedIn" : "loggedOut",
    email: state.email,
    registered: state.registered
  }
}