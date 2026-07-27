/**
 * -----------------------------------------------------------------------------
 * Venue Types
 * -----------------------------------------------------------------------------
 */

export const VenueStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const

export type VenueStatus = (typeof VenueStatus)[keyof typeof VenueStatus]

/* -------------------------------------------------------------------------- */
/* Lookup Types                                                                */
/* -------------------------------------------------------------------------- */

export interface State {
  _id: string
  state: string
}

/* -------------------------------------------------------------------------- */
/* Audit User                                                                  */
/* -------------------------------------------------------------------------- */

export interface VenueAuditUser {
  _id: string
  id: string

  fullName: string
  email: string

  role: string

  isLocked: boolean
}

/* -------------------------------------------------------------------------- */
/* Venue                                                                       */
/* -------------------------------------------------------------------------- */

export interface Venue {
  _id: string

  venueName: string

  stateId: State

  city: string
  address: string

  website: string

  featured: boolean

  mapLink: string | null

  phone: string | null

  uploadVenuePhoto: string | null

  uploadVenueLayout: string | null

  status: VenueStatus

  createdBy: VenueAuditUser

  updatedBy: VenueAuditUser | null

  approvedBy: VenueAuditUser | null

  approvedAt: string | null

  rejectedBy: VenueAuditUser | null

  rejectedAt: string | null

  createdAt: string

  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* Create Venue                                                                */
/* -------------------------------------------------------------------------- */

export interface CreateVenueRequest {
  venueName: string

  stateId: string

  city: string

  address: string

  website: string

  featured: boolean

  mapLink?: string

  phone?: string

  uploadVenuePhoto: File | null

  uploadVenueLayout?: File | null
}

/* -------------------------------------------------------------------------- */
/* Update Venue                                                                */
/* -------------------------------------------------------------------------- */

export interface UpdateVenueRequest extends CreateVenueRequest {}

/* -------------------------------------------------------------------------- */
/* Approve / Reject                                                            */
/* -------------------------------------------------------------------------- */

export interface VenueApprovalRequest {
  reason?: string
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                  */
/* -------------------------------------------------------------------------- */

export interface VenuePagination {
  page: number
  limit: number
  total: number
  totalPages: number
  from: number
  to: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}

export interface VenueListResponse {
  success: boolean
  message: string
  data: Venue[]
  pagination: VenuePagination
}
