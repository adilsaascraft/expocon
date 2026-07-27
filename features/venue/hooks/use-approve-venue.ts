import { useMutation, useQueryClient } from '@tanstack/react-query'

import { venueQueryKeys } from '../lib/venue-query-keys'
import { venueService } from '../services/venue.service'

export function useApproveVenue() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: venueService.approveVenue,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: venueQueryKeys.all,
      })
    },
  })
}
