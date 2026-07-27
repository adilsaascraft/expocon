/**
 * -----------------------------------------------------------------------------
 * Contact Types
 * -----------------------------------------------------------------------------
 */

export const ContactStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const

export type ContactStatus = (typeof ContactStatus)[keyof typeof ContactStatus]

/* -------------------------------------------------------------------------- */
/* Lookup Types                                                                */
/* -------------------------------------------------------------------------- */

export interface State {
  _id: string
  state: string
}

export interface Company {
  _id: string
  companyName: string
}

export interface Venue {
  _id: string
  venueName: string
}

export interface Association {
  _id: string
  associationName: string
}

/* -------------------------------------------------------------------------- */
/* Audit User                                                                  */
/* -------------------------------------------------------------------------- */

export interface ContactAuditUser {
  _id: string

  id: string

  fullName: string

  email: string

  role: string

  isLocked: boolean
}

/* -------------------------------------------------------------------------- */
/* Contact                                                                     */
/* -------------------------------------------------------------------------- */

export interface Contact {
  _id: string

  fullName: string

  email: string

  mobile: string

  stateId: State | null

  companyId: Company | null

  venueId: Venue | null

  associationId: Association | null

  status: ContactStatus

  rejectionReason: string | null

  createdBy: ContactAuditUser

  updatedBy: ContactAuditUser | null

  approvedBy: ContactAuditUser | null

  approvedAt: string | null

  rejectedBy: ContactAuditUser | null

  rejectedAt: string | null

  createdAt: string

  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* Create Contact                                                              */
/* -------------------------------------------------------------------------- */

export interface CreateContactRequest {
  fullName: string

  email: string

  mobile: string

  stateId?: string

  companyId?: string

  venueId?: string

  associationId?: string
}

/* -------------------------------------------------------------------------- */
/* Update Contact                                                              */
/* -------------------------------------------------------------------------- */

export interface UpdateContactRequest extends CreateContactRequest {}

/* -------------------------------------------------------------------------- */
/* Approve / Reject                                                            */
/* -------------------------------------------------------------------------- */

export interface ContactApprovalRequest {
  reason?: string
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                  */
/* -------------------------------------------------------------------------- */

export interface ContactPagination {
  page: number

  limit: number

  total: number

  totalPages: number

  from: number

  to: number

  hasPreviousPage: boolean

  hasNextPage: boolean
}

export interface ContactListResponse {
  success: boolean

  message: string

  data: Contact[]

  pagination: ContactPagination
}
