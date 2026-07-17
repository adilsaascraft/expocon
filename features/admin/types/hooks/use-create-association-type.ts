'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createInvalidateOnSuccess } from '@/lib/react-query/mutation-utils'

import { associationTypeKeys } from '@/features/admin/constants/query-keys'
import { associationService } from '@/features/admin/services/association.service'

/**
 * -----------------------------------------------------------------------------
 * Create Association Type Mutation
 * -----------------------------------------------------------------------------
 */

export function useCreateAssociationType() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: associationService.createAssociationType,

    onSuccess: createInvalidateOnSuccess(
      queryClient,
      associationTypeKeys.list()
    ),
  })
}
