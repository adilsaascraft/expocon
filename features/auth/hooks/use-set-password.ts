'use client'

import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import { authService } from '../services/auth.service'

interface SetPasswordVariables {
  token: string
  password: string
}



export function useSetPassword() {
  return useMutation({
    mutationFn: ({ token, password }: SetPasswordVariables) =>
      authService.setPassword(token, password),

    onSuccess: (response) => {
      toast.success(response.message ?? 'Password set successfully.')
    },

    onError: (error: Error) => {
      toast.error(error.message ?? 'Failed to set password.')
    },
  })
}
