export interface EntryType {
  _id: string
  entryTypeName: string
  createdAt: string
  updatedAt: string
}

export type EntryTypeListResponse = EntryType[]

export interface CreateEntryTypePayload {
  entryTypeName: string
}

export interface UpdateEntryTypePayload {
  entryTypeName: string
}

export interface DeleteEntryTypeParams {
  _id: string
}

export type EntryTypeFormValues =
  | CreateEntryTypePayload
  | UpdateEntryTypePayload
