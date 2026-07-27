import { useMutation, useQueryClient } from '@tanstack/react-query'

import { contactService } from '../services/contact.service'
import { contactQueryKeys } from '../lib/contact-query-keys'

import type { UpdateContactRequest } from '../types/contact.types'

interface UpdateContactVariables {
  id: string
  payload: UpdateContactRequest
}

export function useUpdateContact() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: UpdateContactVariables) =>
      contactService.updateContact(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: contactQueryKeys.all,
      })

      queryClient.invalidateQueries({
        queryKey: contactQueryKeys.detail(variables.id),
      })
    },
  })
}
