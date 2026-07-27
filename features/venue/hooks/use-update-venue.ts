import { useMutation, useQueryClient } from '@tanstack/react-query'

import { venueQueryKeys } from '../lib/venue-query-keys'
import { venueService } from '../services/venue.service'

import type { UpdateVenueRequest } from '../types/venue.types'

interface UpdateVenueVariables {
  id: string
  payload: UpdateVenueRequest
}

export function useUpdateVenue() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: UpdateVenueVariables) =>
      venueService.updateVenue(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: venueQueryKeys.all,
      })

      queryClient.invalidateQueries({
        queryKey: venueQueryKeys.detail(variables.id),
      })
    },
  })
}
