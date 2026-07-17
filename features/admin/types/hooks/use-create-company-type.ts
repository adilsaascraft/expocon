'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createInvalidateOnSuccess } from '@/lib/react-query/mutation-utils'

import { companyTypeKeys } from '@/features/admin/constants/query-keys'
import { companyService } from '@/features/admin/services/company.service'

/**
 * -----------------------------------------------------------------------------
 * Create Company Type Mutation
 * -----------------------------------------------------------------------------
 */

export function useCreateCompanyType() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: companyService.createCompanyType,

    onSuccess: createInvalidateOnSuccess(queryClient, companyTypeKeys.list()),
  })
}
