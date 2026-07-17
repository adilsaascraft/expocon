'use client'

import { useQuery } from '@tanstack/react-query'

import { companyTypeKeys } from '@/features/admin/constants/query-keys'
import { companyService } from '@/features/admin/services/company.service'

/**
 * -----------------------------------------------------------------------------
 * Company Types Query
 * -----------------------------------------------------------------------------
 */

export function useCompanyTypes() {
  return useQuery({
    queryKey: companyTypeKeys.list(),

    queryFn: () => companyService.getCompanyTypes(),

    staleTime: 1000 * 60 * 5,
  })
}
