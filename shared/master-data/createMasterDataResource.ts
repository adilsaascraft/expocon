/**
 * -----------------------------------------------------------------------------
 * ExpoCon Master Data Resource
 * -----------------------------------------------------------------------------
 *
 * Creates a reusable Master Data resource.
 *
 * Responsibilities:
 * - Store entity configuration
 * - Generate query keys
 * - Expose CRUD service
 *
 * This file intentionally contains NO React code.
 * -----------------------------------------------------------------------------
 */

import { api } from '@/lib/api'

import type { ApiResponse } from '@/types/api.types'

import type { MasterDataConfig } from './config'

import type {
  AnyRecord,
  DeleteParams,
  MasterDataEntity,
  MasterDataList,
  UpdateRequest,
} from './types'

/**
 * -----------------------------------------------------------------------------
 * Master Data Resource
 * -----------------------------------------------------------------------------
 */

export interface MasterDataResource<
  TEntity extends MasterDataEntity,
  TCreatePayload extends AnyRecord,
  TUpdatePayload extends AnyRecord,
  TFieldKey extends keyof TCreatePayload,
> {
  /**
   * Master Data configuration.
   */
  config: MasterDataConfig<TEntity, TCreatePayload, TUpdatePayload, TFieldKey>

  /**
   * React Query keys.
   */
  keys: {
    all: readonly [string]

    lists(): readonly [string, 'list']

    list(): readonly [string, 'list']

    details(): readonly [string, 'detail']

    detail(id: string): readonly [string, 'detail', string]
  }

  /**
   * CRUD service.
   */
  service: {
    create(payload: TCreatePayload): ReturnType<typeof api.post<TEntity>>

    getAll(): Promise<MasterDataList<TEntity>>

    getById(_id: string): ReturnType<typeof api.get<ApiResponse<TEntity>>>

    update(
      request: UpdateRequest<TUpdatePayload>,
    ): ReturnType<typeof api.put<TEntity>>

    delete(params: DeleteParams): ReturnType<typeof api.delete<void>>
  }
}

/**
 * -----------------------------------------------------------------------------
 * Create Master Data Resource
 * -----------------------------------------------------------------------------
 */

export function createMasterDataResource<
  TEntity extends MasterDataEntity,
  TCreatePayload extends AnyRecord,
  TUpdatePayload extends AnyRecord,
  TFieldKey extends keyof TCreatePayload,
>(
  config: MasterDataConfig<TEntity, TCreatePayload, TUpdatePayload, TFieldKey>,
): MasterDataResource<TEntity, TCreatePayload, TUpdatePayload, TFieldKey> {
  /**
   * ---------------------------------------------------------------------------
   * Query Keys
   * ---------------------------------------------------------------------------
   */

  const all = [config.api.queryKey] as const

  const keys = {
    all,

    lists: () => [...all, 'list'] as const,

    list: () => [...all, 'list'] as const,

    details: () => [...all, 'detail'] as const,

    detail: (id: string) => [...all, 'detail', id] as const,
  }

  /**
   * ---------------------------------------------------------------------------
   * CRUD Service
   * ---------------------------------------------------------------------------
   */

  const service = {
    /**
     * Create
     */
    create(payload: TCreatePayload) {
      return api.post<TEntity>(config.api.endpoint, payload)
    },

    /**
     * List
     */
    async getAll() {
      const response = await api.get<ApiResponse<MasterDataList<TEntity>>>(
        config.api.endpoint,
      )

      return response.data.data
    },

    /**
     * Detail
     */
    getById(_id: string) {
      return api.get<ApiResponse<TEntity>>(`${config.api.endpoint}/${_id}`)
    },

    /**
     * Update
     */
    update({ _id, payload }: UpdateRequest<TUpdatePayload>) {
      return api.put<TEntity>(`${config.api.endpoint}/${_id}`, payload)
    },

    /**
     * Delete
     */
    delete({ _id }: DeleteParams) {
      return api.delete<void>(`${config.api.endpoint}/${_id}`)
    },
  }

  /**
   * ---------------------------------------------------------------------------
   * Resource
   * ---------------------------------------------------------------------------
   */

  return {
    config,

    keys,

    service,
  }
}
