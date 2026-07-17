'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createInvalidateOnSuccess } from '@/lib/react-query/mutation-utils'

import { companyTypeKeys } from '@/features/admin/constants/query-keys'
import { companyService } from '@/features/admin/services/company.service'

/**
 * -----------------------------------------------------------------------------
 * Update Company Type Mutation
 * -----------------------------------------------------------------------------
 */

export function useUpdateCompanyType() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      _id,
      companyTypeName,
    }: {
      _id: string
      companyTypeName: string
    }) =>
      companyService.updateCompanyType(_id, {
        companyTypeName,
      }),

    onSuccess: createInvalidateOnSuccess(queryClient, companyTypeKeys.list()),
  })
}
