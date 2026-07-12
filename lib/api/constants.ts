/**
 * -----------------------------------------------------------------------------
 * ExpoCon API Constants
 * -----------------------------------------------------------------------------
 *
 * Centralized configuration for the API client.
 * This file should contain configuration only.
 * No business logic.
 * -----------------------------------------------------------------------------
 */

/**
 * Base API URL
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') ?? ''

/**
 * Request timeout (30 seconds)
 */
export const API_TIMEOUT = 30_000

/**
 * Maximum retry attempts for retryable requests.
 */
export const API_MAX_RETRIES = 2

/**
 * Initial retry delay (milliseconds).
 *
 * Exponential backoff:
 * 1000ms
 * 2000ms
 * 4000ms
 */
export const API_RETRY_DELAY = 1_000

/**
 * Retry only for these HTTP status codes.
 */
export const RETRYABLE_STATUS_CODES = new Set([
  408, // Request Timeout
  429, // Too Many Requests
  500, // Internal Server Error
  502, // Bad Gateway
  503, // Service Unavailable
  504, // Gateway Timeout
])

/**
 * Default headers sent with every request.
 *
 * Authorization is injected separately.
 */
export const DEFAULT_HEADERS: HeadersInit = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
}

/**
 * Default response type.
 */
export const DEFAULT_RESPONSE_TYPE = 'json' as const

/**
 * Default fetch credentials.
 *
 * Change to "include" if the backend
 * moves to cookie authentication.
 */
export const DEFAULT_CREDENTIALS: RequestCredentials = 'same-origin'

/**
 * Request modes.
 */
export const DEFAULT_MODE: RequestMode = 'cors'

export const DEFAULT_CACHE: RequestCache = 'no-store'

export const DEFAULT_REDIRECT: RequestRedirect = 'follow'

export const DEFAULT_REFERRER_POLICY: ReferrerPolicy =
  'strict-origin-when-cross-origin'

/**
 * HTTP Methods
 */
export const HTTP_METHOD = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
  HEAD: 'HEAD',
  OPTIONS: 'OPTIONS',
} as const

/**
 * Common HTTP Status Codes
 */
export const HTTP_STATUS = {
  OK: 200,

  CREATED: 201,

  NO_CONTENT: 204,

  BAD_REQUEST: 400,

  UNAUTHORIZED: 401,

  FORBIDDEN: 403,

  NOT_FOUND: 404,

  CONFLICT: 409,

  UNPROCESSABLE_ENTITY: 422,

  TOO_MANY_REQUESTS: 429,

  INTERNAL_SERVER_ERROR: 500,

  BAD_GATEWAY: 502,

  SERVICE_UNAVAILABLE: 503,

  GATEWAY_TIMEOUT: 504,
} as const
