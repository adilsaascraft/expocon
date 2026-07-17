/**
 * -----------------------------------------------------------------------------
 * ExpoCon API Types
 * -----------------------------------------------------------------------------
 *
 * Shared request and response contracts used by the API client.
 *
 * This file intentionally contains no implementation.
 * It only defines the public contracts used throughout the application.
 * -----------------------------------------------------------------------------
 */

export type HttpMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'PATCH'
  | 'DELETE'
  | 'HEAD'
  | 'OPTIONS'

export type ResponseType = 'json' | 'text' | 'blob' | 'arrayBuffer' | 'formData'

export interface QueryParams {
  [key: string]:
    | string
    | number
    | boolean
    | null
    | undefined
    | Array<string | number | boolean>
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body' | 'method'> {
  /**
   * Query string parameters.
   *
   * Example:
   * {
   *   page: 1,
   *   limit: 20,
   *   search: "medical"
   * }
   */
  params?: QueryParams

  /**
   * Request body.
   *
   * Can be:
   * - JSON object
   * - FormData
   * - Blob
   * - string
   */
  body?: unknown

  /**
   * Additional headers.
   */
  headers?: HeadersInit

  /**
   * Abort signal.
   */
  signal?: AbortSignal

  /**
   * Timeout in milliseconds.
   *
   * Defaults to API_TIMEOUT.
   */
  timeout?: number

  /**
   * Number of retry attempts.
   */
  retries?: number

  /**
   * Expected response type.
   */
  responseType?: ResponseType

  /**
   * Skip authentication header.
   *
   * Useful for:
   * Login
   * Public endpoints
   */
  skipAuth?: boolean

  /**
   * Skip automatic refresh token flow.
   *
   * Useful for:
   * - Logout
   * - Refresh endpoint
   */
  skipTokenRefresh?: boolean
}

export interface ApiSuccessResponse<T> {
  data: T
  status: number
  headers: Headers
  message?: string
}

export interface ApiErrorResponse {
  status: number
  message: string
  code?: string
  details?: unknown
}

export interface RetryOptions {
  retries: number
  delay: number
}

export interface ApiClient {
  get<T>(
    url: string,
    options?: ApiRequestOptions,
  ): Promise<ApiSuccessResponse<T>>

  post<T>(
    url: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ): Promise<ApiSuccessResponse<T>>

  put<T>(
    url: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ): Promise<ApiSuccessResponse<T>>

  patch<T>(
    url: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ): Promise<ApiSuccessResponse<T>>

  delete<T>(
    url: string,
    options?: ApiRequestOptions,
  ): Promise<ApiSuccessResponse<T>>
}
