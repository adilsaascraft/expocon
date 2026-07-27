/**
 * -----------------------------------------------------------------------------
 * Company Types
 * -----------------------------------------------------------------------------
 */

export const CompanyStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const

export type CompanyStatus = (typeof CompanyStatus)[keyof typeof CompanyStatus]

/* -------------------------------------------------------------------------- */
/* Lookup Types                                                                */
/* -------------------------------------------------------------------------- */

export interface CompanyType {
  _id: string
  companyTypeName: string
}

export interface State {
  _id: string
  state: string
}

/* -------------------------------------------------------------------------- */
/* Audit User                                                                   */
/* -------------------------------------------------------------------------- */

export interface CompanyAuditUser {
  _id: string
  id: string

  fullName: string
  email: string

  role: string

  isLocked: boolean
}

/* -------------------------------------------------------------------------- */
/* Company                                                                      */
/* -------------------------------------------------------------------------- */

export interface Company {
  _id: string

  companyName: string
  companyEmail: string

  companyTypeId: CompanyType

  stateId: State

  city: string
  address: string

  website: string

  featured: boolean

  mapLink: string | null

  phone: string | null

  mobile: string | null

  uploadLogo: string | null

  status: CompanyStatus

  createdBy: CompanyAuditUser

  updatedBy: CompanyAuditUser | null

  approvedBy: CompanyAuditUser | null

  approvedAt: string | null

  rejectedBy: CompanyAuditUser | null

  rejectedAt: string | null

  createdAt: string

  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* Create Company                                                               */
/* -------------------------------------------------------------------------- */

export interface CreateCompanyRequest {
  companyName: string

  companyEmail: string

  companyTypeId: string

  stateId: string

  city: string

  address: string

  website: string

  featured: boolean

  mapLink?: string

  phone?: string

  mobile?: string

  uploadLogo?: File | null
}

/* -------------------------------------------------------------------------- */
/* Update Company                                                               */
/* -------------------------------------------------------------------------- */

export interface UpdateCompanyRequest extends CreateCompanyRequest {}

/* -------------------------------------------------------------------------- */
/* Approve / Reject                                                             */
/* -------------------------------------------------------------------------- */

export interface CompanyApprovalRequest {
  reason?: string
}


export interface CompanyPagination {
  page: number
  limit: number
  total: number
  totalPages: number
  from: number
  to: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}

export interface CompanyListResponse {
  success: boolean
  message: string
  data: Company[]
  pagination: CompanyPagination
}
