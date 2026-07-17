/**
 * -----------------------------------------------------------------------------
 * ExpoCon Company Type Types
 * -----------------------------------------------------------------------------
 */

export interface CompanyType {
  /**
   * Company Type ID
   */
  _id: string

  /**
   * Company Type Name
   *
   * Example:
   * - Professional Conference Organiser (PCO)
   * - Event Management Company
   * - Exhibition Organizer
   */
  companyTypeName: string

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
 * Company Type List
 * -----------------------------------------------------------------------------
 */

export type CompanyTypeListResponse = CompanyType[]

/**
 * -----------------------------------------------------------------------------
 * Create Company Type
 * -----------------------------------------------------------------------------
 */

export interface CreateCompanyTypePayload {
  companyTypeName: string
}

/**
 * -----------------------------------------------------------------------------
 * Update Company Type
 * -----------------------------------------------------------------------------
 */

export interface UpdateCompanyTypePayload {
  
  companyTypeName: string
}

/**
 * -----------------------------------------------------------------------------
 * Delete Company Type
 * -----------------------------------------------------------------------------
 */

export interface DeleteCompanyTypeParams {
  _id: string
}

/**
 * -----------------------------------------------------------------------------
 * Company Type Form Values
 * -----------------------------------------------------------------------------
 */

export type CompanyTypeFormValues =
  | CreateCompanyTypePayload
  | UpdateCompanyTypePayload
