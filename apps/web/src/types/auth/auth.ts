import type { Models } from "appwrite";

export type AppUser = Models.User<
    Models.Preferences & {
        role?: string;
        seniority?: string;
        yearsOfExperience?: number | null;
        currentLocation?: string;
        desiredLocations?: string[];
        workArrangements?: string[];
        employmentTypes?: string[];
        willingToRelocate?: boolean;
        theme?: string;
        language?: string;
        autoEvaluate?: boolean;
        industryId?: string;
        industry?: string;
        jobId?: string;
        hourlyRateUsd?: number | null;
    }
>;

export type VerificationStatus = "working" | "done" | "failed";

export interface SignUpInput {
    name: string;
    email: string;
    password: string;
}

export interface LogInInput {
    email: string;
    password: string;
}

export interface ConfirmVerificationInput {
    userId: string;
    secret: string;
}

export type AuthErrorCode =
  | "invalid-credentials" | "rate-limited" | "blocked"
  | "unreachable" | "failed" | "reload-needed"

export type AuthStatus = "loading" | "loggedOut" | "loggedIn"

/** What the background worker tells the page. */
export interface AuthState {
  loggedIn: boolean
  email: string
  registered: boolean
}

/** Kept in chrome.storage.local. */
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