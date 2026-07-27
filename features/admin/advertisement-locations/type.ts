export interface AdvertisementLocation {
  _id: string
  advertisementLocationName: string
  createdAt: string
  updatedAt: string
}

export type AdvertisementLocationListResponse = AdvertisementLocation[]

export interface CreateAdvertisementLocationPayload {
  advertisementLocationName: string
}

export interface UpdateAdvertisementLocationPayload {
  advertisementLocationName: string
}

export interface DeleteAdvertisementLocationParams {
  _id: string
}

export type AdvertisementLocationFormValues =
  | CreateAdvertisementLocationPayload
  | UpdateAdvertisementLocationPayload
