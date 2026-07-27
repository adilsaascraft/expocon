import { useMutation, useQueryClient } from '@tanstack/react-query'

import { conferenceService } from '../services/conference.service'
import { conferenceQueryKeys } from '../lib/conference-query-keys'

export function useRejectConference() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: conferenceService.rejectConference,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: conferenceQueryKeys.all,
      })
    },
  })
}
