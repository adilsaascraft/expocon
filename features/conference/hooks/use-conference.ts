import { useQuery } from '@tanstack/react-query'

import { conferenceService } from '../services/conference.service'
import { conferenceQueryKeys } from '../lib/conference-query-keys'

export function useConference(id: string, enabled = true) {
  return useQuery({
    queryKey: conferenceQueryKeys.detail(id),

    queryFn: () => conferenceService.getConference(id),

    enabled: enabled && Boolean(id),
  })
}
