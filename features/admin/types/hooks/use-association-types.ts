'use client'

import { useQuery } from '@tanstack/react-query'

import { associationTypeKeys } from '@/features/admin/constants/query-keys'
import { associationService } from '@/features/admin/services/association.service'

/**
 * -----------------------------------------------------------------------------
 * Association Types Query
 * -----------------------------------------------------------------------------
 */

export function useAssociationTypes() {
  return useQuery({
    queryKey: associationTypeKeys.list(),

    queryFn: () => associationService.getAssociationTypes(),

    staleTime: 1000 * 60 * 5,
  })
}
