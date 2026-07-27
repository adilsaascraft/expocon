/**
 * -----------------------------------------------------------------------------
 * Association Types
 * -----------------------------------------------------------------------------
 */

export const AssociationStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const

export type AssociationStatus =
  (typeof AssociationStatus)[keyof typeof AssociationStatus]

/* -------------------------------------------------------------------------- */
/* Lookup Types                                                                */
/* -------------------------------------------------------------------------- */

export interface AssociationType {
  _id: string
  associationTypeName: string
}

export interface State {
  _id: string
  state: string
}

/* -------------------------------------------------------------------------- */
/* Audit User                                                                  */
/* -------------------------------------------------------------------------- */

export interface AssociationAuditUser {
  _id: string
  id: string

  fullName: string
  email: string

  role: string

  isLocked: boolean
}

/* -------------------------------------------------------------------------- */
/* Association                                                                 */
/* -------------------------------------------------------------------------- */

export interface Association {
  _id: string

  associationName: string

  associationTypeId: AssociationType

  stateId: State

  city: string

  address: string

  website: string

  status: AssociationStatus

  createdBy: AssociationAuditUser

  updatedBy: AssociationAuditUser | null

  approvedBy: AssociationAuditUser | null

  approvedAt: string | null

  rejectedBy: AssociationAuditUser | null

  rejectedAt: string | null

  createdAt: string

  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* Create Association                                                          */
/* -------------------------------------------------------------------------- */

export interface CreateAssociationRequest {
  associationName: string

  associationTypeId: string

  stateId: string

  city: string

  address: string

  website: string
}

/* -------------------------------------------------------------------------- */
/* Update Association                                                          */
/* -------------------------------------------------------------------------- */

export interface UpdateAssociationRequest extends CreateAssociationRequest {}

/* -------------------------------------------------------------------------- */
/* Approve / Reject                                                            */
/* -------------------------------------------------------------------------- */

export interface AssociationApprovalRequest {
  reason?: string
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                  */
/* -------------------------------------------------------------------------- */

export interface AssociationPagination {
  page: number
  limit: number
  total: number
  totalPages: number
  from: number
  to: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}

export interface AssociationListResponse {
  success: boolean
  message: string
  data: Association[]
  pagination: AssociationPagination
}
