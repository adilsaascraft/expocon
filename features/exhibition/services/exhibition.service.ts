import api from '@/lib/api/client'

import type { ApiResponse } from '@/types/api.types'

import { buildExhibitionFormData } from '../lib/exhibition-form-data'

import type {
  Exhibition,
  ExhibitionListResponse,
  CreateExhibitionRequest,
  UpdateExhibitionRequest,
} from '../types/exhibition.types'

const EXHIBITION_ENDPOINT = '/api/exhibitions'

export const exhibitionService = {
  /**
   * Get all exhibitions.
   */
  async getExhibitions(params?: {
    page?: number
    limit?: number

    search?: string

    sortBy?: string
    order?: 'asc' | 'desc'

    status?: string

    eventTypeId?: string
    entryTypeId?: string

    stateId?: string
    venueId?: string

    companyId?: string
    exhibitionTypeId?: string

    month?: string
    year?: string

    startDate?: string
    endDate?: string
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

    if (params?.eventTypeId) {
      searchParams.set('eventTypeId', params.eventTypeId)
    }

    if (params?.entryTypeId) {
      searchParams.set('entryTypeId', params.entryTypeId)
    }

    if (params?.stateId) {
      searchParams.set('stateId', params.stateId)
    }

    if (params?.venueId) {
      searchParams.set('venueId', params.venueId)
    }

    if (params?.companyId) {
      searchParams.set('companyId', params.companyId)
    }

    if (params?.exhibitionTypeId) {
      searchParams.set('exhibitionTypeId', params.exhibitionTypeId)
    }

    if (params?.month) {
      searchParams.set('month', params.month)
    }

    if (params?.year) {
      searchParams.set('year', params.year)
    }

    if (params?.startDate) {
      searchParams.set('startDate', params.startDate)
    }

    if (params?.endDate) {
      searchParams.set('endDate', params.endDate)
    }

    const query = searchParams.toString()

    const response = await api.get<ExhibitionListResponse>(
      query ? `${EXHIBITION_ENDPOINT}?${query}` : EXHIBITION_ENDPOINT,
    )

    return response.data
  },

  /**
   * Get exhibition by id.
   */
  async getExhibition(id: string) {
    const response = await api.get<ApiResponse<Exhibition>>(
      `${EXHIBITION_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Create exhibition.
   */
  async createExhibition(payload: CreateExhibitionRequest) {
    const response = await api.post<ApiResponse<Exhibition>>(
      EXHIBITION_ENDPOINT,
      buildExhibitionFormData(payload),
    )

    return response.data.data
  },

  /**
   * Update exhibition.
   */
  async updateExhibition(id: string, payload: UpdateExhibitionRequest) {
    const response = await api.put<ApiResponse<Exhibition>>(
      `${EXHIBITION_ENDPOINT}/${id}`,
      buildExhibitionFormData(payload),
    )

    return response.data.data
  },

  /**
   * Delete exhibition.
   */
  async deleteExhibition(id: string) {
    const response = await api.delete<ApiResponse<null>>(
      `${EXHIBITION_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Approve exhibition.
   */
  async approveExhibition(id: string) {
    const response = await api.patch<ApiResponse<Exhibition>>(
      `${EXHIBITION_ENDPOINT}/${id}/approve`,
    )

    return response.data.data
  },

  /**
   * Reject exhibition.
   */
  async rejectExhibition(id: string) {
    const response = await api.patch<ApiResponse<Exhibition>>(
      `${EXHIBITION_ENDPOINT}/${id}/reject`,
    )

    return response.data.data
  },
}
