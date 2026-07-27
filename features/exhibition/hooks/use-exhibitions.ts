import { useQuery } from '@tanstack/react-query'

import { exhibitionQueryKeys } from '../lib/exhibition-query-keys'
import { exhibitionService } from '../services/exhibition.service'

interface UseExhibitionsParams {
  page?: number
  limit?: number

  search?: string

  sortBy?: string
  order?: 'asc' | 'desc'

  status?: string

  eventTypeId?: string
  entryTypeId?: string

  stateId?: string
  venueId?: string

  companyId?: string
  exhibitionTypeId?: string

  month?: string
  year?: string

  startDate?: string
  endDate?: string
}

export function useExhibitions(params?: UseExhibitionsParams) {
  return useQuery({
    queryKey: [...exhibitionQueryKeys.lists(), params],

    queryFn: () => exhibitionService.getExhibitions(params),
  })
}
