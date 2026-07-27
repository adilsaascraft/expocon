import { useMutation, useQueryClient } from '@tanstack/react-query'

import { contactService } from '../services/contact.service'
import { contactQueryKeys } from '../lib/contact-query-keys'

export function useRejectContact() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: contactService.rejectContact,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: contactQueryKeys.all,
      })
    },
  })
}
