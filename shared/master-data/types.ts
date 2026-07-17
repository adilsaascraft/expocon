/**
 * -----------------------------------------------------------------------------
 * ExpoCon Master Data Framework Types
 * -----------------------------------------------------------------------------
 *
 * Shared primitive types used throughout the Master Data Framework.
 *
 * This file intentionally contains no React, API, or UI-specific types.
 * -----------------------------------------------------------------------------
 */

/**
 * -----------------------------------------------------------------------------
 * Generic Object
 * -----------------------------------------------------------------------------
 */

export type AnyRecord = object

/**
 * -----------------------------------------------------------------------------
 * Master Data Entity
 * -----------------------------------------------------------------------------
 *
 * Every master-data entity should extend this interface.
 */

export interface MasterDataEntity {
  /**
   * Entity ID.
   */
  _id: string

  /**
   * Created timestamp.
   */
  createdAt: string

  /**
   * Updated timestamp.
   */
  updatedAt: string
}

/**
 * -----------------------------------------------------------------------------
 * Delete Parameters
 * -----------------------------------------------------------------------------
 */

export interface DeleteParams {
  _id: string
}

/**
 * -----------------------------------------------------------------------------
 * Update Request
 * -----------------------------------------------------------------------------
 *
 * Generic payload used by update mutations.
 */

export interface UpdateRequest<TPayload extends AnyRecord> {
  _id: string

  payload: TPayload
}

/**
 * -----------------------------------------------------------------------------
 * Entity List
 * -----------------------------------------------------------------------------
 */

export type MasterDataList<TEntity extends MasterDataEntity> = TEntity[]

/**
 * -----------------------------------------------------------------------------
 * Form Values
 * -----------------------------------------------------------------------------
 */

export type FormValues<TPayload extends AnyRecord> = TPayload
