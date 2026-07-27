import { useMutation } from '@tanstack/react-query'

import { toast } from 'sonner'

import { profileService } from '../services/profile.service'

export function useChangePassword() {
  return useMutation({
    mutationFn: profileService.changePassword,

    onSuccess: () => {
      toast.success('Password changed successfully.')
    },
  })
}
