import { useMutation, useQueryClient } from '@tanstack/react-query'

import { conferenceService } from '../services/conference.service'
import { conferenceQueryKeys } from '../lib/conference-query-keys'

export function useDeleteConference() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: conferenceService.deleteConference,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: conferenceQueryKeys.all,
      })
    },
  })
}
