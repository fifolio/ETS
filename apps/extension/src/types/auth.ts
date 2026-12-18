export type AuthErrorCode =
  | "invalid-credentials"
  | "rate-limited"
  | "blocked"
  | "unreachable"
  | "failed"
  | "reload-needed"

export type AuthStatus = "loading" | "loggedOut" | "loggedIn"

export interface AuthState {
  loggedIn: boolean
  email: string
  registered: boolean
}

export interface StoredSession {
  sessionSecret: string
  email: string
  registered: boolean
}

export interface TokenData {
  token: string
  expires_in: number
}

export interface LoginData extends TokenData {
  session_secret: string
}

export interface CachedToken {
  token: string
  expiresAt: number
}

export interface InstallInfo {
  install_id: string
  browser: string
  browser_version: string
  os: string
  extension_version: string
}

export interface AuthStoreState {
  status: AuthStatus
  email: string
  registered: boolean
  error: AuthErrorCode | null
  busy: boolean
}

export interface AuthStoreActions {
  refresh: () => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}
