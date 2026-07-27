import { useQuery } from '@tanstack/react-query'

import { venueQueryKeys } from '../lib/venue-query-keys'
import { venueService } from '../services/venue.service'

export function useVenue(id: string, enabled = true) {
  return useQuery({
    queryKey: venueQueryKeys.detail(id),
    queryFn: () => venueService.getVenue(id),
    enabled: enabled && Boolean(id),
  })
}
