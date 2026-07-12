import { useMutation } from '@tanstack/react-query'

import { authService } from '../services/auth.service'

import type { ResetPasswordRequest } from '../types/auth.types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Reset Password Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Call Reset Password API
 *
 * Does NOT:
 * - Navigate
 * - Show toast
 * - Manage UI state
 * -----------------------------------------------------------------------------
 */

export function useResetPassword() {
  return useMutation({
    mutationFn: ({
      token,
      payload,
    }: {
      token: string
      payload: ResetPasswordRequest
    }) => authService.resetPassword(token, payload),
  })
}
