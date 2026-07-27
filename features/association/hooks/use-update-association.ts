import { useMutation, useQueryClient } from '@tanstack/react-query'

import { associationService } from '../services/association.service'
import { associationQueryKeys } from '../lib/association-query-keys'

import type { UpdateAssociationRequest } from '../types/association.types'

interface UpdateAssociationVariables {
  id: string
  payload: UpdateAssociationRequest
}

export function useUpdateAssociation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: UpdateAssociationVariables) =>
      associationService.updateAssociation(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: associationQueryKeys.all,
      })

      queryClient.invalidateQueries({
        queryKey: associationQueryKeys.detail(variables.id),
      })
    },
  })
}
