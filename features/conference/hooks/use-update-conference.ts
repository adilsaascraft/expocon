import { useMutation, useQueryClient } from '@tanstack/react-query'

import { conferenceService } from '../services/conference.service'
import { conferenceQueryKeys } from '../lib/conference-query-keys'

import type { UpdateConferenceRequest } from '../types/conference.types'

interface UpdateConferenceVariables {
  id: string
  payload: UpdateConferenceRequest
}

export function useUpdateConference() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: UpdateConferenceVariables) =>
      conferenceService.updateConference(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: conferenceQueryKeys.all,
      })

      queryClient.invalidateQueries({
        queryKey: conferenceQueryKeys.detail(variables.id),
      })
    },
  })
}
