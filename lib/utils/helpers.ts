/**
 * Truncate long text.
 */
export function truncate(text: string, length = 100) {
  if (text.length <= length) return text

  return text.slice(0, length).trimEnd() + '...'
}

/**
 * Get initials from a name.
 */
export function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
}

/**
 * Delay execution.
 */
export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Generate random integer.
 */
export function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
