'use client'

import { useQuery } from '@tanstack/react-query'

import type { MasterDataResource } from './createMasterDataResource'
import type { AnyRecord, MasterDataEntity } from './types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Master Data List Query
 * -----------------------------------------------------------------------------
 *
 * Generic query hook for any master-data resource.
 *
 * Example:
 *
 * const {
 *   data,
 *   isPending,
 *   isError,
 * } = useMasterDataList(companyTypeResource)
 * -----------------------------------------------------------------------------
 */

export function useMasterDataList<
  TEntity extends MasterDataEntity,
  TCreatePayload extends AnyRecord,
  TUpdatePayload extends AnyRecord,
  TFieldKey extends keyof TCreatePayload,
>(
  resource: MasterDataResource<
    TEntity,
    TCreatePayload,
    TUpdatePayload,
    TFieldKey
  >,
) {
  return useQuery({
    queryKey: resource.keys.list(),

    queryFn: () => resource.service.getAll(),

    staleTime: 1000 * 60 * 5,
  })
}
