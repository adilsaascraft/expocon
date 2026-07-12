import { ApiError } from './api-error'
import {
  API_RETRY_DELAY,
  API_TIMEOUT,
  DEFAULT_RESPONSE_TYPE,
  RETRYABLE_STATUS_CODES,
} from './constants'
import type { QueryParams, ResponseType } from './types'

/**
 * -----------------------------------------------------------------------------
 * Query String
 * -----------------------------------------------------------------------------
 */

export function buildUrl(
  baseUrl: string,
  path: string,
  params?: QueryParams,
): string {
  const url = new URL(path, baseUrl)

  if (!params) {
    return url.toString()
  }

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return
    }

    if (Array.isArray(value)) {
      value.forEach((item) => {
        url.searchParams.append(key, String(item))
      })

      return
    }

    url.searchParams.append(key, String(value))
  })

  return url.toString()
}

/**
 * -----------------------------------------------------------------------------
 * JSON Detection
 * -----------------------------------------------------------------------------
 */

export function isJsonResponse(response: Response): boolean {
  const contentType = response.headers.get('content-type')

  return contentType?.includes('application/json') ?? false
}

/**
 * -----------------------------------------------------------------------------
 * Response Parsing
 * -----------------------------------------------------------------------------
 */

export async function parseResponse<T>(
  response: Response,
  responseType: ResponseType = DEFAULT_RESPONSE_TYPE,
): Promise<T> {
  if (response.status === 204) {
    return undefined as T
  }

  try {
    switch (responseType) {
      case 'blob':
        return (await response.blob()) as T

      case 'text':
        return (await response.text()) as T

      case 'arrayBuffer':
        return (await response.arrayBuffer()) as T

      case 'formData':
        return (await response.formData()) as T

      case 'json':
      default:
        if (!isJsonResponse(response)) {
          return undefined as T
        }

        return (await response.json()) as T
    }
  } catch (error) {
    throw ApiError.parsing(error)
  }
}

/**
 * -----------------------------------------------------------------------------
 * Timeout Controller
 * -----------------------------------------------------------------------------
 */

export function createTimeoutController(timeout = API_TIMEOUT): {
  controller: AbortController
  timeoutId: ReturnType<typeof setTimeout>
} {
  const controller = new AbortController()

  const timeoutId = setTimeout(() => {
    controller.abort('TIMEOUT')
  }, timeout)

  return {
    controller,
    timeoutId,
  }
}

/**
 * -----------------------------------------------------------------------------
 * Cleanup
 * -----------------------------------------------------------------------------
 */

export function clearRequestTimeout(
  timeoutId: ReturnType<typeof setTimeout>,
): void {
  clearTimeout(timeoutId)
}

/**
 * -----------------------------------------------------------------------------
 * Retry Delay
 * -----------------------------------------------------------------------------
 */

export function getRetryDelay(attempt: number): number {
  return API_RETRY_DELAY * Math.pow(2, attempt)
}

/**
 * -----------------------------------------------------------------------------
 * Sleep
 * -----------------------------------------------------------------------------
 */

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

/**
 * -----------------------------------------------------------------------------
 * FormData Detection
 * -----------------------------------------------------------------------------
 */

export function isFormData(body: unknown): body is FormData {
  return typeof FormData !== 'undefined' && body instanceof FormData
}

/**
 * -----------------------------------------------------------------------------
 * Body Serialization
 * -----------------------------------------------------------------------------
 */

export function serializeBody(body: unknown): BodyInit | undefined {
  if (
    body === undefined ||
    body === null ||
    body instanceof Blob ||
    body instanceof ArrayBuffer ||
    typeof body === 'string' ||
    isFormData(body)
  ) {
    return body as BodyInit | undefined
  }

  return JSON.stringify(body)
}

/**
 * -----------------------------------------------------------------------------
 * Retry Decision
 * -----------------------------------------------------------------------------
 */


export function shouldRetry(
  attempt: number,
  maxRetries: number,
  status?: number,
): boolean {
  if (attempt >= maxRetries) {
    return false
  }

  // Network errors (no HTTP status) are retryable.
  if (status === undefined) {
    return true
  }

  return RETRYABLE_STATUS_CODES.has(status)
}

/**
 * -----------------------------------------------------------------------------
 * Merge Abort Signals
 * -----------------------------------------------------------------------------
 */

export function mergeAbortSignals(
  ...signals: Array<AbortSignal | undefined>
): AbortSignal {
  const controller = new AbortController()

  signals.forEach((signal) => {
    if (!signal) {
      return
    }

    if (signal.aborted) {
      controller.abort(signal.reason)
      return
    }

    signal.addEventListener('abort', () => controller.abort(signal.reason), {
      once: true,
    })
  })

  return controller.signal
}
