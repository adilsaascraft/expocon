export interface CompanyType {
  _id: string
  companyTypeName: string
  createdAt: string
  updatedAt: string
}

export type CompanyTypeListResponse = CompanyType[]

export interface CreateCompanyTypePayload {
  companyTypeName: string
}

export interface UpdateCompanyTypePayload {
  companyTypeName: string
}

export interface DeleteCompanyTypeParams {
  _id: string
}
export type CompanyTypeFormValues =
  | CreateCompanyTypePayload
  | UpdateCompanyTypePayload
