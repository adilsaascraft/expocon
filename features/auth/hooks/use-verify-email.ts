import { useQuery } from '@tanstack/react-query'

import { authService } from '../services/auth.service'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Verify Email Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Verify email token
 *
 * Does NOT:
 * - Navigate
 * - Show toast
 * - Render UI
 * -----------------------------------------------------------------------------
 */

export function useVerifyEmail(token: string) {
  return useQuery({
    queryKey: ['verify-email', token],

    queryFn: () => authService.verifyEmail(token),

    enabled: !!token,

    retry: false,
  })
}
