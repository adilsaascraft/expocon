/**
 * -----------------------------------------------------------------------------
 * Advertisement Types
 * -----------------------------------------------------------------------------
 */

export const AdvertisementStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const

export type AdvertisementStatus =
  (typeof AdvertisementStatus)[keyof typeof AdvertisementStatus]

/* -------------------------------------------------------------------------- */
/* Lookup Types                                                                */
/* -------------------------------------------------------------------------- */

export interface AdvertisementLocation {
  _id: string

  advertisementLocationName: string
}

/* -------------------------------------------------------------------------- */
/* Audit User                                                                  */
/* -------------------------------------------------------------------------- */

export interface AdvertisementAuditUser {
  _id: string

  id: string

  fullName: string

  email: string

  role: string

  isLocked: boolean
}

/* -------------------------------------------------------------------------- */
/* Advertisement                                                               */
/* -------------------------------------------------------------------------- */

export interface Advertisement {
  _id: string

  advertisementLocationId: AdvertisementLocation

  uploadAdvertisementLogo: string | null

  status: AdvertisementStatus

  createdBy: AdvertisementAuditUser

  updatedBy: AdvertisementAuditUser | null

  approvedBy: AdvertisementAuditUser | null

  approvedAt: string | null

  rejectedBy: AdvertisementAuditUser | null

  rejectedAt: string | null

  createdAt: string

  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* Create Advertisement                                                        */
/* -------------------------------------------------------------------------- */

export interface CreateAdvertisementRequest {
  advertisementLocationId: string

  uploadAdvertisementLogo?: File | null
}

/* -------------------------------------------------------------------------- */
/* Update Advertisement                                                        */
/* -------------------------------------------------------------------------- */

export interface UpdateAdvertisementRequest extends CreateAdvertisementRequest {}

/* -------------------------------------------------------------------------- */
/* Approve / Reject                                                            */
/* -------------------------------------------------------------------------- */

export interface AdvertisementApprovalRequest {
  reason?: string
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                  */
/* -------------------------------------------------------------------------- */

export interface AdvertisementPagination {
  page: number

  limit: number

  total: number

  totalPages: number

  from: number

  to: number

  hasPreviousPage: boolean

  hasNextPage: boolean
}

export interface AdvertisementListResponse {
  success: boolean

  message: string

  data: Advertisement[]

  pagination: AdvertisementPagination
}
