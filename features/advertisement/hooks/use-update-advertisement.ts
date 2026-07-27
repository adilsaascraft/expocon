import { useMutation, useQueryClient } from '@tanstack/react-query'

import { advertisementService } from '../services/advertisement.service'
import { advertisementQueryKeys } from '../lib/advertisement-query-keys'

import type { UpdateAdvertisementRequest } from '../types/advertisement.types'

interface UpdateAdvertisementVariables {
  id: string
  payload: UpdateAdvertisementRequest
}

export function useUpdateAdvertisement() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: UpdateAdvertisementVariables) =>
      advertisementService.updateAdvertisement(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: advertisementQueryKeys.all,
      })

      queryClient.invalidateQueries({
        queryKey: advertisementQueryKeys.detail(variables.id),
      })
    },
  })
}
