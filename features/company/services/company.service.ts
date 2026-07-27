import api from '@/lib/api/client'
import type { ApiResponse } from '@/types/api.types'
import type { CompanyListResponse } from '../types/company.types'
import { buildCompanyFormData } from '../lib/company-form-data'

import type {
  Company,
  CreateCompanyRequest,
  UpdateCompanyRequest,
} from '../types/company.types'

const COMPANY_ENDPOINT = '/api/companies'

export const companyService = {
  /**
   * Get all companies.
   */
  async getCompanies(params?: {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  order?: 'asc' | 'desc'
  status?: string
  featured?: boolean
  stateId?: string
  companyTypeId?: string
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
    searchParams.set(
      'featured',
      String(params.featured),
    )
  }

  if (params?.stateId) {
    searchParams.set(
      'stateId',
      params.stateId,
    )
  }

  if (params?.companyTypeId) {
    searchParams.set(
      'companyTypeId',
      params.companyTypeId,
    )
  }

  const query = searchParams.toString()

  const response =
  await api.get<CompanyListResponse>(
      query
        ? `${COMPANY_ENDPOINT}?${query}`
        : COMPANY_ENDPOINT,
    )

  return response.data
},

  /**
   * Get company by id.
   */
  async getCompany(id: string) {
    const response = await api.get<ApiResponse<Company>>(
      `${COMPANY_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Create company.
   */
  async createCompany(payload: CreateCompanyRequest) {
    const response = await api.post<ApiResponse<Company>>(
      COMPANY_ENDPOINT,
      buildCompanyFormData(payload),
    )

    return response.data.data
  },

  /**
   * Update company.
   */
  async updateCompany(id: string, payload: UpdateCompanyRequest) {
    const response = await api.put<ApiResponse<Company>>(
      `${COMPANY_ENDPOINT}/${id}`,
      buildCompanyFormData(payload),
    )

    return response.data.data
  },

  /**
   * Delete company.
   */
  async deleteCompany(id: string) {
    const response = await api.delete<ApiResponse<null>>(
      `${COMPANY_ENDPOINT}/${id}`,
    )

    return response.data.data
  },

  /**
   * Approve company.
   */
  async approveCompany(id: string) {
    const response = await api.patch<ApiResponse<Company>>(
      `${COMPANY_ENDPOINT}/${id}/approve`,
    )

    return response.data.data
  },

  /**
   * Reject company.
   */
  async rejectCompany(id: string) {
    const response = await api.patch<ApiResponse<Company>>(
      `${COMPANY_ENDPOINT}/${id}/reject`,
    )

    return response.data.data
  },
}
