import { useQuery } from '@tanstack/react-query'

import { advertisementService } from '../services/advertisement.service'
import { advertisementQueryKeys } from '../lib/advertisement-query-keys'

export function useAdvertisement(id: string, enabled = true) {
  return useQuery({
    queryKey: advertisementQueryKeys.detail(id),

    queryFn: () => advertisementService.getAdvertisement(id),

    enabled: enabled && Boolean(id),
  })
}
