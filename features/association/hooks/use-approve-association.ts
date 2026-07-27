import { useMutation, useQueryClient } from '@tanstack/react-query'

import { associationService } from '../services/association.service'
import { associationQueryKeys } from '../lib/association-query-keys'

export function useApproveAssociation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: associationService.approveAssociation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: associationQueryKeys.all,
      })
    },
  })
}
