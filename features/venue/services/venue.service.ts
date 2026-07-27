import api from '@/lib/api/client'
import type { ApiResponse } from '@/types/api.types'

import { buildVenueFormData } from '../lib/venue-form-data'

import type {
  Venue,
  CreateVenueRequest,
  UpdateVenueRequest,
  VenueListResponse,
} from '../types/venue.types'

const VENUE_ENDPOINT = '/api/venues'

export const venueService = {
  /**
   * Get all venues.
   */
  async getVenues(params?: {
    page?: number
    limit?: number
    search?: string
    sortBy?: string
    order?: 'asc' | 'desc'
    status?: string
    featured?: boolean
    stateId?: string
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

    if (params?.featured !== undefined) {
      searchParams.set('featured', String(params.featured))
    }

    if (params?.stateId) {
      searchParams.set('stateId', params.stateId)
    }

    const query = searchParams.toString()

    const response = await api.get<VenueListResponse>(
      query ? `${VENUE_ENDPOINT}?${query}` : VENUE_ENDPOINT,
    )

    return response.data
  },

  /**
   * Get venue by id.
   */
  async getVenue(id: string) {
    const response = await api.get<ApiResponse<Venue>>(
      `${VENUE_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Create venue.
   */
  async createVenue(payload: CreateVenueRequest) {
    const response = await api.post<ApiResponse<Venue>>(
      VENUE_ENDPOINT,
      buildVenueFormData(payload),
    )

    return response.data.data
  },

  /**
   * Update venue.
   */
  async updateVenue(id: string, payload: UpdateVenueRequest) {
    const response = await api.put<ApiResponse<Venue>>(
      `${VENUE_ENDPOINT}/${id}`,
      buildVenueFormData(payload),
    )

    return response.data.data
  },

  /**
   * Delete venue.
   */
  async deleteVenue(id: string) {
    const response = await api.delete<ApiResponse<null>>(
      `${VENUE_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Approve venue.
   */
  async approveVenue(id: string) {
    const response = await api.patch<ApiResponse<Venue>>(
      `${VENUE_ENDPOINT}/${id}/approve`,
    )

    return response.data.data
  },

  /**
   * Reject venue.
   */
  async rejectVenue(id: string) {
    const response = await api.patch<ApiResponse<Venue>>(
      `${VENUE_ENDPOINT}/${id}/reject`,
    )

    return response.data.data
  },
}
