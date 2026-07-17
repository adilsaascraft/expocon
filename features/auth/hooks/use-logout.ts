import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'

import { api } from '@/lib/api'
import { ROUTES } from '@/config/route'

import { authService } from '../services/auth.service'
import { useAuthStore } from '../store/auth.store'

export function useLogout() {
  const router = useRouter()

  const queryClient = useQueryClient()

  const logout = useAuthStore((state) => state.logout)

  const performClientLogout = async () => {
    api.reset()

    logout()

    queryClient.clear()

    router.replace(ROUTES.public.home)
  }

  return useMutation({
    mutationFn: () => authService.logout(),

    onSettled: async () => {
      await performClientLogout()
    },
  })
}
