import { useQuery } from '@tanstack/react-query'

import { associationQueryKeys } from '../lib/association-query-keys'
import { associationService } from '../services/association.service'

interface UseAssociationsParams {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  order?: 'asc' | 'desc'
  status?: string
  stateId?: string
  associationTypeId?: string
}

export function useAssociations(params?: UseAssociationsParams) {
  return useQuery({
    queryKey: [...associationQueryKeys.lists(), params],

    queryFn: () => associationService.getAssociations(params),
  })
}
