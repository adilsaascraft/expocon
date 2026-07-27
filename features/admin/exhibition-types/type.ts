export interface ExhibitionType {
  _id: string
  exhibitionTypeName: string
  createdAt: string
  updatedAt: string
}

export type ExhibitionTypeListResponse = ExhibitionType[]

export interface CreateExhibitionTypePayload {
  exhibitionTypeName: string
}

export interface UpdateExhibitionTypePayload {
  exhibitionTypeName: string
}

export interface DeleteExhibitionTypeParams {
  _id: string
}

export type ExhibitionTypeFormValues =
  | CreateExhibitionTypePayload
  | UpdateExhibitionTypePayload
