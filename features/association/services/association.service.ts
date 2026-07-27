import api from '@/lib/api/client'

import type { ApiResponse } from '@/types/api.types'

import type {
  Association,
  AssociationListResponse,
  CreateAssociationRequest,
  UpdateAssociationRequest,
} from '../types/association.types'

const ASSOCIATION_ENDPOINT = '/api/associations'

export const associationService = {
  /**
   * Get all associations.
   */
  async getAssociations(params?: {
    page?: number
    limit?: number
    search?: string
    sortBy?: string
    order?: 'asc' | 'desc'
    status?: string
    stateId?: string
    associationTypeId?: string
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

    if (params?.stateId) {
      searchParams.set('stateId', params.stateId)
    }

    if (params?.associationTypeId) {
      searchParams.set('associationTypeId', params.associationTypeId)
    }

    const query = searchParams.toString()

    const response = await api.get<AssociationListResponse>(
      query ? `${ASSOCIATION_ENDPOINT}?${query}` : ASSOCIATION_ENDPOINT,
    )

    return response.data
  },

  /**
   * Get association by id.
   */
  async getAssociation(id: string) {
    const response = await api.get<ApiResponse<Association>>(
      `${ASSOCIATION_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Create association.
   */
  async createAssociation(payload: CreateAssociationRequest) {
    const response = await api.post<ApiResponse<Association>>(
      ASSOCIATION_ENDPOINT,
      payload,
    )

    return response.data.data
  },

  /**
   * Update association.
   */
  async updateAssociation(id: string, payload: UpdateAssociationRequest) {
    const response = await api.put<ApiResponse<Association>>(
      `${ASSOCIATION_ENDPOINT}/${id}`,
      payload,
    )

    return response.data.data
  },

  /**
   * Delete association.
   */
  async deleteAssociation(id: string) {
    const response = await api.delete<ApiResponse<null>>(
      `${ASSOCIATION_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Approve association.
   */
  async approveAssociation(id: string) {
    const response = await api.patch<ApiResponse<Association>>(
      `${ASSOCIATION_ENDPOINT}/${id}/approve`,
    )

    return response.data.data
  },

  /**
   * Reject association.
   */
  async rejectAssociation(id: string) {
    const response = await api.patch<ApiResponse<Association>>(
      `${ASSOCIATION_ENDPOINT}/${id}/reject`,
    )

    return response.data.data
  },
}
