export interface EventType {
  _id: string
  eventTypeName: string
  createdAt: string
  updatedAt: string
}

export type EventTypeListResponse = EventType[]

export interface CreateEventTypePayload {
  eventTypeName: string
}

export interface UpdateEventTypePayload {
  eventTypeName: string
}

export interface DeleteEventTypeParams {
  _id: string
}

export type EventTypeFormValues =
  | CreateEventTypePayload
  | UpdateEventTypePayload
