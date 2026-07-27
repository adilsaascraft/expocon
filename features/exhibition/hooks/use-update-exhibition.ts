import { useMutation, useQueryClient } from '@tanstack/react-query'

import { exhibitionService } from '../services/exhibition.service'
import { exhibitionQueryKeys } from '../lib/exhibition-query-keys'

import type { UpdateExhibitionRequest } from '../types/exhibition.types'

interface UpdateExhibitionVariables {
  id: string
  payload: UpdateExhibitionRequest
}

export function useUpdateExhibition() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: UpdateExhibitionVariables) =>
      exhibitionService.updateExhibition(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: exhibitionQueryKeys.all,
      })

      queryClient.invalidateQueries({
        queryKey: exhibitionQueryKeys.detail(variables.id),
      })
    },
  })
}
