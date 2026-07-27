import { useMutation, useQueryClient } from '@tanstack/react-query'

import { exhibitionService } from '../services/exhibition.service'
import { exhibitionQueryKeys } from '../lib/exhibition-query-keys'

export function useCreateExhibition() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: exhibitionService.createExhibition,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: exhibitionQueryKeys.all,
      })
    },
  })
}
