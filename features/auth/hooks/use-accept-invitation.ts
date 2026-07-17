'use client'

import { useQuery } from '@tanstack/react-query'

import { authService } from '../services/auth.service'

interface UseAcceptInvitationOptions {
  token: string
}

export function useAcceptInvitation({ token }: UseAcceptInvitationOptions) {
  return useQuery({
    queryKey: ['accept-invitation', token],

    queryFn: () => authService.acceptInvitation(token),

    enabled: Boolean(token),

    retry: false,

    staleTime: Infinity,
  })
}
