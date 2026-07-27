export interface ConferenceSegment {
  _id: string
  conferenceSegmentName: string
  createdAt: string
  updatedAt: string
}

export type ConferenceSegmentListResponse = ConferenceSegment[]

export interface CreateConferenceSegmentPayload {
  conferenceSegmentName: string
}

export interface UpdateConferenceSegmentPayload {
  conferenceSegmentName: string
}

export interface DeleteConferenceSegmentParams {
  _id: string
}

export type ConferenceSegmentFormValues =
  | CreateConferenceSegmentPayload
  | UpdateConferenceSegmentPayload
