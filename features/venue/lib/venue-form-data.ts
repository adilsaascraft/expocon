import type {
  CreateVenueRequest,
  UpdateVenueRequest,
} from '../types/venue.types'

type VenuePayload = CreateVenueRequest | UpdateVenueRequest

export function buildVenueFormData(payload: VenuePayload): FormData {
  const formData = new FormData()

  formData.append('venueName', payload.venueName)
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

  if (payload.uploadVenuePhoto) {
    formData.append('uploadVenuePhoto', payload.uploadVenuePhoto)
  }

  if (payload.uploadVenueLayout) {
    formData.append('uploadVenueLayout', payload.uploadVenueLayout)
  }

  return formData
}
