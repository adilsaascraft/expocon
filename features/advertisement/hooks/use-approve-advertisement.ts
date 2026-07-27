import { useMutation, useQueryClient } from '@tanstack/react-query'

import { advertisementService } from '../services/advertisement.service'
import { advertisementQueryKeys } from '../lib/advertisement-query-keys'

export function useApproveAdvertisement() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: advertisementService.approveAdvertisement,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: advertisementQueryKeys.all,
      })
    },
  })
}
