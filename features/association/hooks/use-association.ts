import { useQuery } from '@tanstack/react-query'

import { associationService } from '../services/association.service'
import { associationQueryKeys } from '../lib/association-query-keys'

export function useAssociation(id: string, enabled = true) {
  return useQuery({
    queryKey: associationQueryKeys.detail(id),
    queryFn: () => associationService.getAssociation(id),
    enabled: enabled && Boolean(id),
  })
}
