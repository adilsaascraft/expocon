import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'sonner'

import { useAuthStore } from '@/features/auth/store/auth.store'

import { profileService } from '../services/profile.service'

export function useUploadProfileImage() {
  const queryClient = useQueryClient()

  const updateUser = useAuthStore((state) => state.updateUser)

  return useMutation({
    mutationFn: profileService.uploadProfileImage,

    onSuccess: (response) => {
      updateUser(response.data.data)

      queryClient.setQueryData(['profile'], response.data)

      toast.success(response.data.message)
    },
  })
}
