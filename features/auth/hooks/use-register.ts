import { useMutation } from '@tanstack/react-query'

import { authService } from '../services/auth.service'

import type { RegisterRequest } from '../types/auth.types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Register Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Call Register API
 *
 * Does NOT:
 * - Store authentication state
 * - Navigate
 * - Show toast
 * - Manage UI state
 * -----------------------------------------------------------------------------
 */

export function useRegister() {
  return useMutation({
    mutationFn: (payload: RegisterRequest) => authService.register(payload),
  })
}
