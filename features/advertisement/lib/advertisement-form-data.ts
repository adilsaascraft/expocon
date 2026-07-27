import type {
  CreateAdvertisementRequest,
  UpdateAdvertisementRequest,
} from '../types/advertisement.types'

type AdvertisementPayload =
  | CreateAdvertisementRequest
  | UpdateAdvertisementRequest

export function buildAdvertisementFormData(
  payload: AdvertisementPayload,
): FormData {
  const formData = new FormData()

  formData.append('advertisementLocationId', payload.advertisementLocationId)

  if (payload.uploadAdvertisementLogo) {
    formData.append('uploadAdvertisementLogo', payload.uploadAdvertisementLogo)
  }

  return formData
}
