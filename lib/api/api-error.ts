import type { ApiErrorResponse } from './types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon API Error
 * -----------------------------------------------------------------------------
 *
 * Standardized error object used by the API client.
 * Every request failure should throw an instance of ApiError.
 * -----------------------------------------------------------------------------
 */

export type ApiErrorType =
  | 'NETWORK'
  | 'TIMEOUT'
  | 'ABORT'
  | 'HTTP'
  | 'PARSING'
  | 'UNKNOWN'

export interface ApiErrorOptions {
  type: ApiErrorType
  message: string
  status?: number
  code?: string
  details?: unknown
  cause?: unknown
}

export class ApiError extends Error {
  readonly type: ApiErrorType
  readonly status?: number
  readonly code?: string
  readonly details?: unknown
  readonly cause?: unknown

  constructor(options: ApiErrorOptions) {
    super(options.message)

    this.name = 'ApiError'

    this.type = options.type
    this.status = options.status
    this.code = options.code
    this.details = options.details
    this.cause = options.cause

    Object.setPrototypeOf(this, ApiError.prototype)
  }

  /**
   * ---------------------------------------------------------------------------
   * Error Type Helpers
   * ---------------------------------------------------------------------------
   */

  get isNetworkError(): boolean {
    return this.type === 'NETWORK'
  }

  get isTimeoutError(): boolean {
    return this.type === 'TIMEOUT'
  }

  get isAbortError(): boolean {
    return this.type === 'ABORT'
  }

  get isHttpError(): boolean {
    return this.type === 'HTTP'
  }

  get isParsingError(): boolean {
    return this.type === 'PARSING'
  }

  get isUnknownError(): boolean {
    return this.type === 'UNKNOWN'
  }

  /**
   * ---------------------------------------------------------------------------
   * HTTP Status Helpers
   * ---------------------------------------------------------------------------
   */

  get isBadRequest(): boolean {
    return this.status === 400
  }

  get isUnauthorized(): boolean {
    return this.status === 401
  }

  get isForbidden(): boolean {
    return this.status === 403
  }

  get isNotFound(): boolean {
    return this.status === 404
  }

  get isConflict(): boolean {
    return this.status === 409
  }

  get isValidationError(): boolean {
    return this.status === 422
  }

  get isRateLimited(): boolean {
    return this.status === 429
  }

  get isServerError(): boolean {
    return !!this.status && this.status >= 500
  }

  /**
   * ---------------------------------------------------------------------------
   * Factory Methods
   * ---------------------------------------------------------------------------
   */

  static network(cause?: unknown) {
    return new ApiError({
      type: 'NETWORK',
      message: 'Unable to connect. Please check your internet connection.',
      cause,
    })
  }

  static timeout(timeout: number) {
    return new ApiError({
      type: 'TIMEOUT',
      message: `Request timed out after ${timeout} ms.`,
    })
  }

  static aborted() {
    return new ApiError({
      type: 'ABORT',
      message: 'Request was cancelled.',
    })
  }

  static parsing(cause?: unknown) {
    return new ApiError({
      type: 'PARSING',
      message: 'Failed to parse the server response.',
      cause,
    })
  }

  static unknown(cause?: unknown) {
    return new ApiError({
      type: 'UNKNOWN',
      message: 'Something went wrong.',
      cause,
    })
  }

  static fromResponse(response: ApiErrorResponse) {
    return new ApiError({
      type: 'HTTP',
      status: response.status,
      message: response.message,
      code: response.code,
      details: response.details,
    })
  }

  /**
   * ---------------------------------------------------------------------------
   * Serialization
   * ---------------------------------------------------------------------------
   */

  toJSON() {
    return {
      name: this.name,
      type: this.type,
      message: this.message,
      status: this.status,
      code: this.code,
      details: this.details,
    }
  }
}
