export interface State {
  _id: string
  state: string
  createdAt: string
  updatedAt: string
}

export type StateListResponse = State[]

export interface CreateStatePayload {
  state: string
}

export interface UpdateStatePayload {
  state: string
}

export interface DeleteStateParams {
  _id: string
}

export type StateFormValues = CreateStatePayload | UpdateStatePayload
