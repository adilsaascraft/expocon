'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createInvalidateOnSuccess } from '@/lib/react-query/mutation-utils'

import { associationTypeKeys } from '@/features/admin/constants/query-keys'
import { associationService } from '@/features/admin/services/association.service'

/**
 * -----------------------------------------------------------------------------
 * Delete Association Type Mutation
 * -----------------------------------------------------------------------------
 */

export function useDeleteAssociationType() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: associationService.deleteAssociationType,

    onSuccess: createInvalidateOnSuccess(
      queryClient,
      associationTypeKeys.list()
    ),
  })
}
