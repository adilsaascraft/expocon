'use client'

import { useQuery } from '@tanstack/react-query'

import { staffService } from '../../services/staff.service'
import { adminKeys } from '../../constants/query-keys'

export function useStaffList() {
  return useQuery({
    queryKey: adminKeys.staff(),

    queryFn: () => staffService.getStaff(),

    staleTime: 1000 * 60 * 5,
  })
}
