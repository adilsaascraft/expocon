/**
 * -----------------------------------------------------------------------------
 * ExpoCon Association Type Types
 * -----------------------------------------------------------------------------
 */

export interface AssociationType {
  /**
   * Association Type ID
   */
  _id: string

  /**
   * Association Type Name
   */
  associationTypeName: string

  /**
   * Created timestamp.
   */
  createdAt: string

  /**
   * Last updated timestamp.
   */
  updatedAt: string
}

/**
 * -----------------------------------------------------------------------------
 * Association Type List
 * -----------------------------------------------------------------------------
 */

export type AssociationTypeListResponse = AssociationType[]

/**
 * -----------------------------------------------------------------------------
 * Create Association Type
 * -----------------------------------------------------------------------------
 */

export interface CreateAssociationTypePayload {
  associationTypeName: string
}

/**
 * -----------------------------------------------------------------------------
 * Update Association Type
 * -----------------------------------------------------------------------------
 */

export interface UpdateAssociationTypePayload {
  associationTypeName: string
}

/**
 * -----------------------------------------------------------------------------
 * Delete Association Type
 * -----------------------------------------------------------------------------
 */

export interface DeleteAssociationTypeParams {
  _id: string
}

/**
 * -----------------------------------------------------------------------------
 * Association Type Form Values
 * -----------------------------------------------------------------------------
 */

export type AssociationTypeFormValues =
  | CreateAssociationTypePayload
  | UpdateAssociationTypePayload
