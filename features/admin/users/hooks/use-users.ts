'use client'

import { useQuery } from '@tanstack/react-query'

import { adminKeys } from '../../constants/query-keys'
import { userService } from '../../services/user.service'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Users Query
 * -----------------------------------------------------------------------------
 *
 * Fetches all registered users.
 * -----------------------------------------------------------------------------
 */

export function useUsers() {
  return useQuery({
    queryKey: adminKeys.users(),

    queryFn: () => userService.getUsers(),

    staleTime: 1000 * 60 * 5,
  })
}
