export interface InterestedAs {
  _id: string
  interestedAsName: string
  createdAt: string
  updatedAt: string
}

export type InterestedAsListResponse = InterestedAs[]

export interface CreateInterestedAsPayload {
  interestedAsName: string
}

export interface UpdateInterestedAsPayload {
  interestedAsName: string
}

export interface DeleteInterestedAsParams {
  _id: string
}

export type InterestedAsFormValues =
  | CreateInterestedAsPayload
  | UpdateInterestedAsPayload
