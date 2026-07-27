import api from '@/lib/api/client'

import type { ApiResponse } from '@/types/api.types'

import { buildConferenceFormData } from '../lib/conference-form-data'

import type {
  Conference,
  ConferenceListResponse,
  CreateConferenceRequest,
  UpdateConferenceRequest,
} from '../types/conference.types'

const CONFERENCE_ENDPOINT = '/api/conferences'

export const conferenceService = {
  /**
   * Get all conferences.
   */
  async getConferences(params?: {
    page?: number
    limit?: number

    search?: string

    sortBy?: string
    order?: 'asc' | 'desc'

    status?: string

    conferenceTypeId?: string
    entryTypeId?: string

    stateId?: string
    venueId?: string

    companyId?: string
    conferenceSegmentId?: string
    associationId?: string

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

    if (params?.conferenceTypeId) {
      searchParams.set('conferenceTypeId', params.conferenceTypeId)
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

    if (params?.conferenceSegmentId) {
      searchParams.set('conferenceSegmentId', params.conferenceSegmentId)
    }

    if (params?.associationId) {
      searchParams.set('associationId', params.associationId)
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

    const response = await api.get<ConferenceListResponse>(
      query ? `${CONFERENCE_ENDPOINT}?${query}` : CONFERENCE_ENDPOINT,
    )

    return response.data
  },

  /**
   * Get conference by id.
   */
  async getConference(id: string) {
    const response = await api.get<ApiResponse<Conference>>(
      `${CONFERENCE_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Create conference.
   */
  async createConference(payload: CreateConferenceRequest) {
    const response = await api.post<ApiResponse<Conference>>(
      CONFERENCE_ENDPOINT,
      buildConferenceFormData(payload),
    )

    return response.data.data
  },

  /**
   * Update conference.
   */
  async updateConference(id: string, payload: UpdateConferenceRequest) {
    const response = await api.put<ApiResponse<Conference>>(
      `${CONFERENCE_ENDPOINT}/${id}`,
      buildConferenceFormData(payload),
    )

    return response.data.data
  },

  /**
   * Delete conference.
   */
  async deleteConference(id: string) {
    const response = await api.delete<ApiResponse<null>>(
      `${CONFERENCE_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Approve conference.
   */
  async approveConference(id: string) {
    const response = await api.patch<ApiResponse<Conference>>(
      `${CONFERENCE_ENDPOINT}/${id}/approve`,
    )

    return response.data.data
  },

  /**
   * Reject conference.
   */
  async rejectConference(id: string) {
    const response = await api.patch<ApiResponse<Conference>>(
      `${CONFERENCE_ENDPOINT}/${id}/reject`,
    )

    return response.data.data
  },
}
