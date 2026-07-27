import { useQuery } from '@tanstack/react-query'

import { venueQueryKeys } from '../lib/venue-query-keys'
import { venueService } from '../services/venue.service'

interface UseVenuesParams {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  order?: 'asc' | 'desc'
  status?: string
  featured?: boolean
  stateId?: string
}

export function useVenues(params?: UseVenuesParams) {
  return useQuery({
    queryKey: [...venueQueryKeys.lists(), params],

    queryFn: () => venueService.getVenues(params),
  })
}
