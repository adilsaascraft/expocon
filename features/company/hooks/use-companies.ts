import { useQuery } from '@tanstack/react-query'

import { companyQueryKeys } from '../lib/company-query-keys'
import { companyService } from '../services/company.service'

interface UseCompaniesParams {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  order?: 'asc' | 'desc'
  status?: string
  featured?: boolean
  stateId?: string
  companyTypeId?: string
}

export function useCompanies(params?: UseCompaniesParams) {
  return useQuery({
    queryKey: [...companyQueryKeys.lists(), params],

    queryFn: () => companyService.getCompanies(params),
  })
}
