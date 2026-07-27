import { useQuery } from '@tanstack/react-query'

import { advertisementQueryKeys } from '../lib/advertisement-query-keys'
import { advertisementService } from '../services/advertisement.service'

interface UseAdvertisementsParams {
  page?: number
  limit?: number

  search?: string

  sortBy?: string
  order?: 'asc' | 'desc'

  status?: string

  advertisementLocationId?: string
}

export function useAdvertisements(params?: UseAdvertisementsParams) {
  return useQuery({
    queryKey: [...advertisementQueryKeys.lists(), params],

    queryFn: () => advertisementService.getAdvertisements(params),
  })
}
