import { useMutation, useQueryClient } from '@tanstack/react-query'

import { exhibitionService } from '../services/exhibition.service'
import { exhibitionQueryKeys } from '../lib/exhibition-query-keys'

export function useApproveExhibition() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: exhibitionService.approveExhibition,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: exhibitionQueryKeys.all,
      })
    },
  })
}
