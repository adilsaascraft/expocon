export interface AssociationType {
  _id: string
  associationTypeName: string
  createdAt: string
  updatedAt: string
}

export type AssociationTypeListResponse = AssociationType[]

export interface CreateAssociationTypePayload {
  associationTypeName: string
}

export interface UpdateAssociationTypePayload {
  associationTypeName: string
}

export interface DeleteAssociationTypeParams {
  _id: string
}

export type AssociationTypeFormValues =
  | CreateAssociationTypePayload
  | UpdateAssociationTypePayload
