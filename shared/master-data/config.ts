import type { AnyRecord } from './types'
import type { MasterDataEntity } from './types'
/**
 * -----------------------------------------------------------------------------
 * ExpoCon Master Data Framework Configuration
 * -----------------------------------------------------------------------------
 *
 * Defines the contract for every master-data entity supported by the reusable
 * CRUD framework.
 *
 * This file intentionally contains no React, API implementation, TanStack
 * Query, or UI-specific logic.
 * -----------------------------------------------------------------------------
 */

/**
 * -----------------------------------------------------------------------------
 * Entity Metadata
 * -----------------------------------------------------------------------------
 */

export interface MasterDataEntityConfig {
  /**
   * Singular entity name.
   *
   * Example:
   * Company Type
   */
  singular: string

  /**
   * Plural entity name.
   *
   * Example:
   * Company Types
   */
  plural: string
}

/**
 * -----------------------------------------------------------------------------
 * API Configuration
 * -----------------------------------------------------------------------------
 */

export interface MasterDataApiConfig {
  /**
   * REST endpoint.
   *
   * Example:
   * /api/company-types
   */
  endpoint: string

  /**
   * Base React Query key.
   *
   * Example:
   * company-types
   */
  queryKey: string
}

/**
 * -----------------------------------------------------------------------------
 * Editable Field Configuration
 * -----------------------------------------------------------------------------
 */

export interface MasterDataFieldConfig<
  TPayload extends AnyRecord,
  TFieldKey extends keyof TPayload,
> {
  /**
   * Payload property name.
   *
   * Examples:
   * companyTypeName
   * associationTypeName
   * conferenceTypeName
   */
  key: TFieldKey

  /**
   * Form label.
   */
  label: string

  /**
   * Input placeholder.
   */
  placeholder: string
}

/**
 * -----------------------------------------------------------------------------
 * Master Data Configuration
 * -----------------------------------------------------------------------------
 */

export interface MasterDataConfig<


TEntity extends MasterDataEntity,
  TCreatePayload extends AnyRecord,
  TUpdatePayload extends AnyRecord,
  TFieldKey extends keyof TCreatePayload,
> {
  /**
   * Entity metadata.
   */
  entity: MasterDataEntityConfig

  /**
   * API configuration.
   */
  api: MasterDataApiConfig

  /**
   * Editable field configuration.
   */
  field: MasterDataFieldConfig<TCreatePayload, TFieldKey>
}
