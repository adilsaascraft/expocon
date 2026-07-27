export interface ConferenceType {
  _id: string
  conferenceTypeName: string
  createdAt: string
  updatedAt: string
}

export type ConferenceTypeListResponse = ConferenceType[]

export interface CreateConferenceTypePayload {
  conferenceTypeName: string
}

export interface UpdateConferenceTypePayload {
  conferenceTypeName: string
}

export interface DeleteConferenceTypeParams {
  _id: string
}

export type ConferenceTypeFormValues =
  | CreateConferenceTypePayload
  | UpdateConferenceTypePayload
