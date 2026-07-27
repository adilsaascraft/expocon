import { useQuery } from '@tanstack/react-query'

import { contactService } from '../services/contact.service'
import { contactQueryKeys } from '../lib/contact-query-keys'

export function useContact(id: string, enabled = true) {
  return useQuery({
    queryKey: contactQueryKeys.detail(id),

    queryFn: () => contactService.getContact(id),

    enabled: enabled && Boolean(id),
  })
}
