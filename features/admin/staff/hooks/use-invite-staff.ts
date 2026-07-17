'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { staffService } from '../../services/staff.service'
import type { InviteStaffPayload } from '../types/staff.types'
import { adminKeys } from '../../constants/query-keys'

export function useInviteStaff() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: InviteStaffPayload) =>
      staffService.inviteStaff(payload),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: adminKeys.staff(),
      })

      toast.success(
        response.data.message || 'Staff invitation sent successfully.',
      )
    },

    onError: (error: Error) => {
      toast.error(error.message || 'Failed to invite staff.')
    },
  })
}
