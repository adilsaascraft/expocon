import { useQuery } from '@tanstack/react-query'

import { profileService } from '../services/profile.service'

export function useProfile(enabled = true) {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => profileService.getProfile(),
    enabled,
  })
}
