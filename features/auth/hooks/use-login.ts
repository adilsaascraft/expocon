import { useMutation } from '@tanstack/react-query'

import { api } from '@/lib/api'

import { authService } from '../services/auth.service'
import { useAuthStore } from '../store/auth.store'

import type { AuthSession, LoginRequest } from '../types/auth.types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Login Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Call login API
 * - Store access token in API client memory
 * - Restore authenticated session in Zustand
 *
 * Does NOT:
 * - Navigate
 * - Show toast
 * - Render UI
 * -----------------------------------------------------------------------------
 */

export function useLogin() {
  const login = useAuthStore((state) => state.login)

  return useMutation({
    mutationFn: (payload: LoginRequest) => authService.login(payload),

    onSuccess: (response) => {
      const session: AuthSession = response.data

      /**
       * Store access token in API client memory.
       */
      api.setAccessToken(session.accessToken)

      /**
       * Restore authenticated session.
       */
      login(session)
    },
  })
}
