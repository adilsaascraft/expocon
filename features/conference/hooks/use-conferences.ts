import { useQuery } from '@tanstack/react-query'

import { conferenceQueryKeys } from '../lib/conference-query-keys'
import { conferenceService } from '../services/conference.service'

interface UseConferencesParams {
  page?: number
  limit?: number

  search?: string

  sortBy?: string
  order?: 'asc' | 'desc'

  status?: string

  conferenceTypeId?: string
  entryTypeId?: string

  stateId?: string
  venueId?: string

  companyId?: string
  conferenceSegmentId?: string
  associationId?: string

  month?: string
  year?: string

  startDate?: string
  endDate?: string
}

export function useConferences(params?: UseConferencesParams) {
  return useQuery({
    queryKey: [...conferenceQueryKeys.lists(), params],

    queryFn: () => conferenceService.getConferences(params),
  })
}
