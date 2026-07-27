import type {
  CreateConferenceRequest,
  UpdateConferenceRequest,
} from '../types/conference.types'

type ConferencePayload = CreateConferenceRequest | UpdateConferenceRequest

export function buildConferenceFormData(payload: ConferencePayload): FormData {
  const formData = new FormData()

  formData.append('conferenceTypeId', payload.conferenceTypeId)

  formData.append('conferenceName', payload.conferenceName)

  formData.append('conferenceShortName', payload.conferenceShortName)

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

  if (payload.conferenceSegmentId?.trim()) {
    formData.append('conferenceSegmentId', payload.conferenceSegmentId)
  }

  if (payload.associationId?.trim()) {
    formData.append('associationId', payload.associationId)
  }

  if (payload.committeeMember?.trim()) {
    formData.append('committeeMember', payload.committeeMember)
  }

  if (payload.frequency?.trim()) {
    formData.append('frequency', payload.frequency)
  }

  if (payload.aboutConference?.trim()) {
    formData.append('aboutConference', payload.aboutConference)
  }

  if (payload.uploadConferenceLogo) {
    formData.append('uploadConferenceLogo', payload.uploadConferenceLogo)
  }

  return formData
}
