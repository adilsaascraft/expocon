import api from '@/lib/api/client'

import type { ApiResponse } from '@/types/api.types'

import type {
  Contact,
  ContactListResponse,
  CreateContactRequest,
  UpdateContactRequest,
} from '../types/contact.types'

const CONTACT_ENDPOINT = '/api/contacts'

export const contactService = {
  /**
   * Get all contacts.
   */
  async getContacts(params?: {
    page?: number
    limit?: number

    search?: string

    sortBy?: string
    order?: 'asc' | 'desc'

    status?: string

    stateId?: string
    companyId?: string
    venueId?: string
    associationId?: string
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

    if (params?.companyId) {
      searchParams.set('companyId', params.companyId)
    }

    if (params?.venueId) {
      searchParams.set('venueId', params.venueId)
    }

    if (params?.associationId) {
      searchParams.set('associationId', params.associationId)
    }

    const query = searchParams.toString()

    const response = await api.get<ContactListResponse>(
      query ? `${CONTACT_ENDPOINT}?${query}` : CONTACT_ENDPOINT,
    )

    return response.data
  },

  /**
   * Get contact by id.
   */
  async getContact(id: string) {
    const response = await api.get<ApiResponse<Contact>>(
      `${CONTACT_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Create contact.
   */
  async createContact(payload: CreateContactRequest) {
    const response = await api.post<ApiResponse<Contact>>(
      CONTACT_ENDPOINT,
      payload,
    )

    return response.data.data
  },

  /**
   * Update contact.
   */
  async updateContact(id: string, payload: UpdateContactRequest) {
    const response = await api.put<ApiResponse<Contact>>(
      `${CONTACT_ENDPOINT}/${id}`,
      payload,
    )

    return response.data.data
  },

  /**
   * Delete contact.
   */
  async deleteContact(id: string) {
    const response = await api.delete<ApiResponse<null>>(
      `${CONTACT_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Approve contact.
   */
  async approveContact(id: string) {
    const response = await api.patch<ApiResponse<Contact>>(
      `${CONTACT_ENDPOINT}/${id}/approve`,
    )

    return response.data.data
  },

  /**
   * Reject contact.
   */
  async rejectContact(id: string) {
    const response = await api.patch<ApiResponse<Contact>>(
      `${CONTACT_ENDPOINT}/${id}/reject`,
    )

    return response.data.data
  },
}
