/**
 * Returns true if the value is null, undefined, empty,
 * or contains only whitespace.
 */
export function isEmpty(value?: string | null): boolean {
  return value == null || value.trim().length === 0
}

/**
 * Returns true if the value has non-whitespace content.
 */
export function isNotEmpty(value?: string | null): boolean {
  return !isEmpty(value)
}

/**
 * Basic email validation.
 */
export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

/**
 * Validate absolute URL.
 */
export function isUrl(value: string): boolean {
  try {
    new URL(value)
    return true
  } catch {
    return false
  }
}

/**
 * Returns true if the value contains only digits.
 */
export function isNumeric(value: string): boolean {
  return /^\d+$/.test(value)
}

/**
 * Returns true if the value is a valid Indian mobile number.
 */
export function isIndianMobile(value: string): boolean {
  return /^[6-9]\d{9}$/.test(value)
}
