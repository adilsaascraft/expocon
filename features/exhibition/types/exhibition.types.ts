/**
 * -----------------------------------------------------------------------------
 * Exhibition Types
 * -----------------------------------------------------------------------------
 */

export const ExhibitionStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const

export type ExhibitionStatus =
  (typeof ExhibitionStatus)[keyof typeof ExhibitionStatus]

/* -------------------------------------------------------------------------- */
/* Lookup Types                                                                */
/* -------------------------------------------------------------------------- */

export interface EventType {
  _id: string
  eventTypeName: string
}

export interface EntryType {
  _id: string
  entryTypeName: string
}

export interface ExhibitionType {
  _id: string
  exhibitionTypeName: string
}

export interface Company {
  _id: string
  companyName: string
}

export interface Venue {
  _id: string
  venueName: string
}

export interface State {
  _id: string
  state: string
}

/* -------------------------------------------------------------------------- */
/* Audit User                                                                  */
/* -------------------------------------------------------------------------- */

export interface ExhibitionAuditUser {
  _id: string
  id: string

  fullName: string
  email: string

  role: string

  isLocked: boolean
}

/* -------------------------------------------------------------------------- */
/* Exhibition                                                                  */
/* -------------------------------------------------------------------------- */

export interface Exhibition {
  _id: string

  eventTypeId: EventType

  eventName: string

  eventShortName: string

  startDate: string

  endDate: string

  month: string

  year: string

  entryTypeId: EntryType

  city: string

  stateId: State

  venueId: Venue | null

  website: string

  companyId: Company | null

  exhibitionTypeId: ExhibitionType | null

  uploadEventLogo: string | null

  frequency: string | null

  aboutExhibition: string | null

  exhibitorProfile: string | null

  speciality: string | null

  visitorProfile: string | null

  status: ExhibitionStatus

  rejectionReason: string | null

  createdBy: ExhibitionAuditUser

  updatedBy: ExhibitionAuditUser | null

  approvedBy: ExhibitionAuditUser | null

  approvedAt: string | null

  rejectedBy: ExhibitionAuditUser | null

  rejectedAt: string | null

  createdAt: string

  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* Create Exhibition                                                           */
/* -------------------------------------------------------------------------- */

export interface CreateExhibitionRequest {
  eventTypeId: string

  eventName: string

  eventShortName: string

  startDate: Date

  endDate: Date

  month: string

  year: string

  entryTypeId: string

  city: string

  stateId: string

  venueId?: string

  website: string

  companyId?: string

  exhibitionTypeId?: string

  uploadEventLogo?: File | null

  frequency?: string

  aboutExhibition?: string

  exhibitorProfile?: string

  speciality?: string

  visitorProfile?: string
}

/* -------------------------------------------------------------------------- */
/* Update Exhibition                                                           */
/* -------------------------------------------------------------------------- */

export interface UpdateExhibitionRequest extends CreateExhibitionRequest {}

/* -------------------------------------------------------------------------- */
/* Approve / Reject                                                            */
/* -------------------------------------------------------------------------- */

export interface ExhibitionApprovalRequest {
  reason?: string
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                  */
/* -------------------------------------------------------------------------- */

export interface ExhibitionPagination {
  page: number
  limit: number
  total: number
  totalPages: number
  from: number
  to: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}

export interface ExhibitionListResponse {
  success: boolean
  message: string
  data: Exhibition[]
  pagination: ExhibitionPagination
}
