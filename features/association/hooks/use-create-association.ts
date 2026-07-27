import { useMutation, useQueryClient } from '@tanstack/react-query'

import { associationService } from '../services/association.service'
import { associationQueryKeys } from '../lib/association-query-keys'

export function useCreateAssociation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: associationService.createAssociation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: associationQueryKeys.all,
      })
    },
  })
}
