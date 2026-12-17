export const API_URL = process.env.PLASMO_PUBLIC_API_URL ?? ""
export const WEB_URL = process.env.PLASMO_PUBLIC_WEB_URL ?? ""
export const APPWRITE_ENDPOINT = process.env.PLASMO_PUBLIC_APPWRITE_ENDPOINT ?? ""
export const APPWRITE_PROJECT_ID = process.env.PLASMO_PUBLIC_APPWRITE_PROJECT_ID ?? ""

// Changes to "/dash" when the dashboard moves there.
export const DASHBOARD_URL = `${WEB_URL}/`