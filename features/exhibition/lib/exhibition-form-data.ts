import type {
  CreateExhibitionRequest,
  UpdateExhibitionRequest,
} from '../types/exhibition.types'

type ExhibitionPayload = CreateExhibitionRequest | UpdateExhibitionRequest

export function buildExhibitionFormData(payload: ExhibitionPayload): FormData {
  const formData = new FormData()

  formData.append('eventTypeId', payload.eventTypeId)

  formData.append('eventName', payload.eventName)

  formData.append('eventShortName', payload.eventShortName)

  formData.append('startDate', payload.startDate.toISOString())

  formData.append('endDate', payload.endDate.toISOString())

  formData.append('month', payload.month)

  formData.append('year', payload.year)

  formData.append('entryTypeId', payload.entryTypeId)

  formData.append('city', payload.city)

  formData.append('stateId', payload.stateId)

  formData.append('website', payload.website)

  if (payload.venueId?.trim()) {
    formData.append('venueId', payload.venueId)
  }

  if (payload.companyId?.trim()) {
    formData.append('companyId', payload.companyId)
  }

  if (payload.exhibitionTypeId?.trim()) {
    formData.append('exhibitionTypeId', payload.exhibitionTypeId)
  }

  if (payload.frequency?.trim()) {
    formData.append('frequency', payload.frequency)
  }

  if (payload.aboutExhibition?.trim()) {
    formData.append('aboutExhibition', payload.aboutExhibition)
  }

  if (payload.exhibitorProfile?.trim()) {
    formData.append('exhibitorProfile', payload.exhibitorProfile)
  }

  if (payload.speciality?.trim()) {
    formData.append('speciality', payload.speciality)
  }

  if (payload.visitorProfile?.trim()) {
    formData.append('visitorProfile', payload.visitorProfile)
  }

  if (payload.uploadEventLogo) {
    formData.append('uploadEventLogo', payload.uploadEventLogo)
  }

  return formData
}
