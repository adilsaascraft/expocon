'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { staffService } from '../../services/staff.service'
import type { DeleteStaffParams } from '../types/staff.types'
import { adminKeys } from '../../constants/query-keys'

export function useDeleteStaff() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id }: DeleteStaffParams) => staffService.deleteStaff({ id }),

    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: adminKeys.staff(),
      })

      toast.success(response?.message ?? 'Staff deleted successfully.')
    },

    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete staff.')
    },
  })
}
