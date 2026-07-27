import { useMutation, useQueryClient } from '@tanstack/react-query'

import { conferenceService } from '../services/conference.service'
import { conferenceQueryKeys } from '../lib/conference-query-keys'

export function useApproveConference() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: conferenceService.approveConference,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: conferenceQueryKeys.all,
      })
    },
  })
}
