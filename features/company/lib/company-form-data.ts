import type {
  CreateCompanyRequest,
  UpdateCompanyRequest,
} from '../types/company.types'

type CompanyPayload = CreateCompanyRequest | UpdateCompanyRequest

export function buildCompanyFormData(payload: CompanyPayload): FormData {
  const formData = new FormData()

  formData.append('companyName', payload.companyName)
  formData.append('companyEmail', payload.companyEmail)
  formData.append('companyTypeId', payload.companyTypeId)
  formData.append('stateId', payload.stateId)
  formData.append('city', payload.city)
  formData.append('address', payload.address)
  formData.append('website', payload.website)
  formData.append('featured', String(payload.featured))

  if (payload.mapLink?.trim()) {
    formData.append('mapLink', payload.mapLink)
  }

  if (payload.phone?.trim()) {
    formData.append('phone', payload.phone)
  }

  if (payload.mobile?.trim()) {
    formData.append('mobile', payload.mobile)
  }

  if (payload.uploadLogo) {
    formData.append('uploadLogo', payload.uploadLogo)
  }

  return formData
}
