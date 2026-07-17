'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createInvalidateOnSuccess } from '@/lib/react-query/mutation-utils'

import { associationTypeKeys } from '@/features/admin/constants/query-keys'
import { associationService } from '@/features/admin/services/association.service'

/**
 * -----------------------------------------------------------------------------
 * Update Association Type Mutation
 * -----------------------------------------------------------------------------
 */

export function useUpdateAssociationType() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      _id,
      associationTypeName,
    }: {
      _id: string
      associationTypeName: string
    }) =>
      associationService.updateAssociationType(_id, {
        associationTypeName,
      }),

    onSuccess: createInvalidateOnSuccess(
      queryClient,
      associationTypeKeys.list()
    ),
  })
}
