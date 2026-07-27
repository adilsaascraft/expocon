import { useMutation, useQueryClient } from '@tanstack/react-query'

import { conferenceService } from '../services/conference.service'
import { conferenceQueryKeys } from '../lib/conference-query-keys'

export function useCreateConference() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: conferenceService.createConference,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: conferenceQueryKeys.all,
      })
    },
  })
}
