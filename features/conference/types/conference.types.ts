/**
 * -----------------------------------------------------------------------------
 * Conference Types
 * -----------------------------------------------------------------------------
 */

export const ConferenceStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const

export type ConferenceStatus =
  (typeof ConferenceStatus)[keyof typeof ConferenceStatus]

/* -------------------------------------------------------------------------- */
/* Lookup Types                                                                */
/* -------------------------------------------------------------------------- */

export interface ConferenceType {
  _id: string
  conferenceTypeName: string
}

export interface EntryType {
  _id: string
  entryTypeName: string
}

export interface ConferenceSegment {
  _id: string
  conferenceSegmentName: string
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

export interface Association {
  _id: string
  associationName: string
}

/* -------------------------------------------------------------------------- */
/* Audit User                                                                  */
/* -------------------------------------------------------------------------- */

export interface ConferenceAuditUser {
  _id: string

  id: string

  fullName: string

  email: string

  role: string

  isLocked: boolean
}

/* -------------------------------------------------------------------------- */
/* Conference                                                                  */
/* -------------------------------------------------------------------------- */

export interface Conference {
  _id: string

  conferenceTypeId: ConferenceType

  conferenceName: string

  conferenceShortName: string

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

  conferenceSegmentId: ConferenceSegment | null

  associationId: Association | null

  uploadConferenceLogo: string | null

  committeeMember: string | null

  frequency: string | null

  aboutConference: string | null

  status: ConferenceStatus

  rejectionReason: string | null

  createdBy: ConferenceAuditUser

  updatedBy: ConferenceAuditUser | null

  approvedBy: ConferenceAuditUser | null

  approvedAt: string | null

  rejectedBy: ConferenceAuditUser | null

  rejectedAt: string | null

  createdAt: string

  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* Create Conference                                                           */
/* -------------------------------------------------------------------------- */

export interface CreateConferenceRequest {
  conferenceTypeId: string

  conferenceName: string

  conferenceShortName: string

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

  conferenceSegmentId?: string

  associationId?: string

  uploadConferenceLogo?: File | null

  committeeMember?: string

  frequency?: string

  aboutConference?: string
}

/* -------------------------------------------------------------------------- */
/* Update Conference                                                           */
/* -------------------------------------------------------------------------- */

export interface UpdateConferenceRequest extends CreateConferenceRequest {}

/* -------------------------------------------------------------------------- */
/* Approve / Reject                                                            */
/* -------------------------------------------------------------------------- */

export interface ConferenceApprovalRequest {
  reason?: string
}

/* -------------------------------------------------------------------------- */
/* Pagination                                                                  */
/* -------------------------------------------------------------------------- */

export interface ConferencePagination {
  page: number

  limit: number

  total: number

  totalPages: number

  from: number

  to: number

  hasPreviousPage: boolean

  hasNextPage: boolean
}

export interface ConferenceListResponse {
  success: boolean

  message: string

  data: Conference[]

  pagination: ConferencePagination
}
