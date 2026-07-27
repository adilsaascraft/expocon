import { useQuery } from '@tanstack/react-query'

import { companyService } from '../services/company.service'
import { companyQueryKeys } from '../lib/company-query-keys'

export function useCompany(id: string, enabled = true) {
  return useQuery({
    queryKey: companyQueryKeys.detail(id),
    queryFn: () => companyService.getCompany(id),
    enabled: enabled && Boolean(id),
  })
}
