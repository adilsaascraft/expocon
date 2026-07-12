import { useMutation } from '@tanstack/react-query'

import { authService } from '../services/auth.service'

import type { ForgotPasswordRequest } from '../types/auth.types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Forgot Password Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Call Forgot Password API
 *
 * Does NOT:
 * - Navigate
 * - Show toast
 * - Manage UI state
 * -----------------------------------------------------------------------------
 */

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload: ForgotPasswordRequest) =>
      authService.forgotPassword(payload),
  })
}
