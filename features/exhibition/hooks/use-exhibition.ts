import { useQuery } from '@tanstack/react-query'

import { exhibitionService } from '../services/exhibition.service'
import { exhibitionQueryKeys } from '../lib/exhibition-query-keys'

export function useExhibition(id: string, enabled = true) {
  return useQuery({
    queryKey: exhibitionQueryKeys.detail(id),

    queryFn: () => exhibitionService.getExhibition(id),

    enabled: enabled && Boolean(id),
  })
}
