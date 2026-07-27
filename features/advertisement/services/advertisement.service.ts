import api from '@/lib/api/client'

import type { ApiResponse } from '@/types/api.types'

import type {
  Advertisement,
  AdvertisementListResponse,
  CreateAdvertisementRequest,
  UpdateAdvertisementRequest,
} from '../types/advertisement.types'

import { buildAdvertisementFormData } from '../lib/advertisement-form-data'

const ADVERTISEMENT_ENDPOINT = '/api/advertisements'

export const advertisementService = {
  /**
   * Get all advertisements.
   */
  async getAdvertisements(params?: {
    page?: number
    limit?: number

    search?: string

    sortBy?: string
    order?: 'asc' | 'desc'

    status?: string

    advertisementLocationId?: string
  }) {
    const searchParams = new URLSearchParams()

    if (params?.page) {
      searchParams.set('page', String(params.page))
    }

    if (params?.limit) {
      searchParams.set('limit', String(params.limit))
    }

    if (params?.search) {
      searchParams.set('search', params.search)
    }

    if (params?.sortBy) {
      searchParams.set('sortBy', params.sortBy)
    }

    if (params?.order) {
      searchParams.set('order', params.order)
    }

    if (params?.status) {
      searchParams.set('status', params.status)
    }

    if (params?.advertisementLocationId) {
      searchParams.set(
        'advertisementLocationId',
        params.advertisementLocationId,
      )
    }

    const query = searchParams.toString()

    const response = await api.get<AdvertisementListResponse>(
      query ? `${ADVERTISEMENT_ENDPOINT}?${query}` : ADVERTISEMENT_ENDPOINT,
    )

    return response.data
  },

  /**
   * Get advertisement by id.
   */
  async getAdvertisement(id: string) {
    const response = await api.get<ApiResponse<Advertisement>>(
      `${ADVERTISEMENT_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Create advertisement.
   */
  async createAdvertisement(payload: CreateAdvertisementRequest) {
    const response = await api.post<ApiResponse<Advertisement>>(
      ADVERTISEMENT_ENDPOINT,
      buildAdvertisementFormData(payload),
    )

    return response.data.data
  },

  /**
   * Update advertisement.
   */
  async updateAdvertisement(id: string, payload: UpdateAdvertisementRequest) {
    const response = await api.put<ApiResponse<Advertisement>>(
      `${ADVERTISEMENT_ENDPOINT}/${id}`,
      buildAdvertisementFormData(payload),
    )

    return response.data.data
  },

  /**
   * Delete advertisement.
   */
  async deleteAdvertisement(id: string) {
    const response = await api.delete<ApiResponse<null>>(
      `${ADVERTISEMENT_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Approve advertisement.
   */
  async approveAdvertisement(id: string) {
    const response = await api.patch<ApiResponse<Advertisement>>(
      `${ADVERTISEMENT_ENDPOINT}/${id}/approve`,
    )

    return response.data.data
  },

  /**
   * Reject advertisement.
   */
  async rejectAdvertisement(id: string) {
    const response = await api.patch<ApiResponse<Advertisement>>(
      `${ADVERTISEMENT_ENDPOINT}/${id}/reject`,
    )

    return response.data.data
  },
}
