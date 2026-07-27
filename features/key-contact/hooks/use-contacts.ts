import { useQuery } from '@tanstack/react-query'

import { contactQueryKeys } from '../lib/contact-query-keys'
import { contactService } from '../services/contact.service'

interface UseContactsParams {
  page?: number
  limit?: number

  search?: string

  sortBy?: string
  order?: 'asc' | 'desc'

  status?: string

  stateId?: string
  companyId?: string
  venueId?: string
  associationId?: string
}

export function useContacts(params?: UseContactsParams) {
  return useQuery({
    queryKey: [...contactQueryKeys.lists(), params],

    queryFn: () => contactService.getContacts(params),
  })
}
