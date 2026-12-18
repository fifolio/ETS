export interface ApiRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  body?: unknown
  token?: string
  installId?: string
  sessionSecret?: string
}

export interface ApiResult<T> {
  status: number
  ok: boolean
  data: T | null
}