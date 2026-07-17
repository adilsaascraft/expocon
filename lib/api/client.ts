import { ApiError } from './api-error'
import type { AuthSession } from '@/features/auth/types/auth.types'
import {
  API_BASE_URL,
  API_MAX_RETRIES,
  API_TIMEOUT,
  DEFAULT_CREDENTIALS,
  DEFAULT_HEADERS,
  DEFAULT_MODE,
  DEFAULT_REDIRECT,
  DEFAULT_REFERRER_POLICY,
} from './constants'

import type {
  ApiClient as IApiClient,
  ApiRequestOptions,
  ApiErrorResponse,
  ApiSuccessResponse,
  HttpMethod,
} from './types'

import {
  buildUrl,
  clearRequestTimeout,
  createTimeoutController,
  getRetryDelay,
  mergeAbortSignals,
  parseResponse,
  serializeBody,
  shouldRetry,
  sleep,
  isFormData,
} from './utils'
import { ApiResponse } from '@/types/api.types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon API Client
 * -----------------------------------------------------------------------------
 */



class ApiClient implements IApiClient {
  /**
   * ---------------------------------------------------------------------------
   * Authentication State
   * ---------------------------------------------------------------------------
   */
  private isLoggingOut = false

  private accessToken: string | null = null

  private refreshPromise: Promise<AuthSession | null> | null = null

  private logoutHandler?: () => Promise<void> | void

  /**
   * ---------------------------------------------------------------------------
   * Authorization
   * ---------------------------------------------------------------------------
   *
   * This method intentionally returns null for now.
   * Later we'll integrate authentication without changing
   * the rest of the API client.
   */
  protected getAccessToken(): string | null {
    return this.accessToken
  }

  /**
   * Set access token.
   */
  setAccessToken(token: string | null) {
    this.accessToken = token
  }

  /**
   * Clear access token.
   */
  clearAccessToken() {
    this.accessToken = null
  }

  /**
   * Register logout callback.
   */
  setLogoutHandler(handler: () => void) {
    this.logoutHandler = handler
  }

  /**
   * ---------------------------------------------------------------------------
   * Initialize Authentication
   * ---------------------------------------------------------------------------
   *
   * Called once when the application starts.
   *
   * Attempts to silently refresh the access token using the
   * HTTP-only refresh cookie.
   *
   * Returns:
   * - true  -> authenticated
   * - false -> not authenticated
   * ---------------------------------------------------------------------------
   */

  async initialize(): Promise<AuthSession | null> {
    return this.refreshAccessToken()
  }

  /**
   * Restore authenticated session.
   */
  restore(session: AuthSession) {
    this.setAccessToken(session.accessToken)
  }

  /**
   * Reset API client authentication state.
   */
  reset() {
    this.accessToken = null
    this.refreshPromise = null
  }

  /**
   * ---------------------------------------------------------------------------
   * Refresh Access Token
   * ---------------------------------------------------------------------------
   */

  protected async refreshAccessToken(): Promise<AuthSession | null> {
    if (this.refreshPromise) {
      return this.refreshPromise
    }

    this.refreshPromise = (async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/refresh-token`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            Accept: 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error('Refresh failed')
        }

        const json = (await response.json()) as ApiResponse<AuthSession>

        const session = json.data

        this.setAccessToken(session.accessToken)

        return session
      } catch {
  this.reset()

  if (!this.isLoggingOut) {
    this.isLoggingOut = true

    try {
      await this.logoutHandler?.()
    } finally {
      this.isLoggingOut = false
    }
  }

  return null
} finally {
  this.refreshPromise = null
} 
})()

    return this.refreshPromise
  }

  /**
   * ---------------------------------------------------------------------------
   * Build Headers
   * ---------------------------------------------------------------------------
   */

  protected async buildHeaders(options: ApiRequestOptions): Promise<Headers> {
    const headers = new Headers(DEFAULT_HEADERS)

    if (options.headers) {
      new Headers(options.headers).forEach((value, key) => {
        headers.set(key, value)
      })
    }

    if (isFormData(options.body)) {
      headers.delete('Content-Type')
    }

    if (!options.skipAuth) {
      const token = this.getAccessToken()

      if (token && !headers.has('Authorization')) {
        headers.set('Authorization', `Bearer ${token}`)
      }
    }

    return headers
  }

  /**
   * ---------------------------------------------------------------------------
   * Development Logger
   * ---------------------------------------------------------------------------
   */

  protected log(
    method: HttpMethod,
    url: string,
    status: number,
    duration: number,
  ) {
    if (process.env.NODE_ENV !== 'development') {
      return
    }

    console.info(
      `%c${method}`,
      'color:#2563eb;font-weight:bold',
      url,
      `${status}`,
      `${duration}ms`,
    )
  }

  /**
   * ---------------------------------------------------------------------------
   * Core Request
   * ---------------------------------------------------------------------------
   */

  protected async request<T>(
    method: HttpMethod,
    path: string,
    options: ApiRequestOptions = {},
  ): Promise<ApiSuccessResponse<T>> {
    const url = buildUrl(API_BASE_URL, path, options.params)

    const timeout = options.timeout ?? API_TIMEOUT
    const retries = options.retries ?? API_MAX_RETRIES

    let attempt = 0

    while (true) {
      const headers = await this.buildHeaders(options)

      const startedAt = performance.now()

      const { controller, timeoutId } = createTimeoutController(timeout)

      const signal = mergeAbortSignals(controller.signal, options.signal)

      try {
        const response = await fetch(url, {
          method,
          headers,
          body: serializeBody(options.body),

          signal,

          credentials: options.credentials ?? DEFAULT_CREDENTIALS,

          mode: options.mode ?? DEFAULT_MODE,

          cache: options.cache ?? 'no-store',

          redirect: options.redirect ?? DEFAULT_REDIRECT,

          referrerPolicy: options.referrerPolicy ?? DEFAULT_REFERRER_POLICY,
        })

        const duration = Math.round(performance.now() - startedAt)

        this.log(method, url, response.status, duration)

        /**
         * Remaining implementation:
         *
         * - Handle HTTP errors
         * - Retry logic
         * - Parse response
         * - Return ApiSuccessResponse<T>
         *
         * Implemented in Part 2.
         */

        /**
         * ---------------------------------------------------------------------
         * HTTP Error Handling
         * ---------------------------------------------------------------------
         */

        if (!response.ok) {
          let errorResponse: ApiErrorResponse = {
            status: response.status,
            message: response.statusText,
          }

          try {
            if (
              response.headers.get('content-type')?.includes('application/json')
            ) {
              const body = await response.json()

              errorResponse = {
                status: response.status,
                message: body?.message ?? body?.error ?? response.statusText,
                code: body?.code,
                details: body?.details,
              }
            }
          } catch {
            // Ignore parsing errors for error responses.
          }

          if (shouldRetry(attempt, retries, response.status)) {
            attempt++

            await sleep(getRetryDelay(attempt))

            continue
          }

          /**
           * ---------------------------------------------------------------------
           * Automatic Access Token Refresh
           * ---------------------------------------------------------------------
           */

         if (
           response.status === 401 &&
           !options.skipAuth &&
           !options.skipTokenRefresh
         ) {
           const session = await this.refreshAccessToken()

           if (session) {
             continue
           }
         }

          throw ApiError.fromResponse(errorResponse)
        }

        /**
         * ---------------------------------------------------------------------
         * Success Response
         * ---------------------------------------------------------------------
         */

        const data = await parseResponse<T>(response, options.responseType)

        return {
          data,
          status: response.status,
          headers: response.headers,
        }
      } catch (error) {
        /**
         * ---------------------------------------------------------------------
         * Already Standardized
         * ---------------------------------------------------------------------
         */

        if (error instanceof ApiError) {
          throw error
        }

        /**
         * ---------------------------------------------------------------------
         * Abort
         * ---------------------------------------------------------------------
         */

        if (error instanceof DOMException) {
          if (error.name === 'AbortError') {
            /**
             * Your updated timeout controller
             * should abort with reason = "TIMEOUT"
             */

            if (controller.signal.reason === 'TIMEOUT') {
              if (shouldRetry(attempt, retries)) {
                attempt++

                await sleep(getRetryDelay(attempt))

                continue
              }

              throw ApiError.timeout(timeout)
            }

            throw ApiError.aborted()
          }
        }

        /**
         * ---------------------------------------------------------------------
         * Network Errors
         * ---------------------------------------------------------------------
         */

        if (error instanceof TypeError) {
          if (shouldRetry(attempt, retries)) {
            attempt++

            await sleep(getRetryDelay(attempt))

            continue
          }

          throw ApiError.network(error)
        }

        /**
         * ---------------------------------------------------------------------
         * Unknown Errors
         * ---------------------------------------------------------------------
         */

        throw ApiError.unknown(error)
      } finally {
        clearRequestTimeout(timeoutId)
      }
    }
  }

  /**
   * ---------------------------------------------------------------------------
   * GET
   * ---------------------------------------------------------------------------
   */

  async get<T>(
    url: string,
    options?: ApiRequestOptions,
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>('GET', url, options)
  }

  /**
   * ---------------------------------------------------------------------------
   * POST
   * ---------------------------------------------------------------------------
   */

  async post<T>(
    url: string,
    body?: unknown,
    options: ApiRequestOptions = {},
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>('POST', url, {
      ...options,
      body,
    })
  }

  /**
   * ---------------------------------------------------------------------------
   * PUT
   * ---------------------------------------------------------------------------
   */

  async put<T>(
    url: string,
    body?: unknown,
    options: ApiRequestOptions = {},
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>('PUT', url, {
      ...options,
      body,
    })
  }

  /**
   * ---------------------------------------------------------------------------
   * PATCH
   * ---------------------------------------------------------------------------
   */

  async patch<T>(
    url: string,
    body?: unknown,
    options: ApiRequestOptions = {},
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>('PATCH', url, {
      ...options,
      body,
    })
  }

  /**
   * ---------------------------------------------------------------------------
   * DELETE
   * ---------------------------------------------------------------------------
   */

  async delete<T>(
    url: string,
    options?: ApiRequestOptions,
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>('DELETE', url, options)
  }
}

/**
 * -----------------------------------------------------------------------------
 * Singleton API Client
 * -----------------------------------------------------------------------------
 */

export const api = new ApiClient()

export default api
