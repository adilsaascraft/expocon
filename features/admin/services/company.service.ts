import { api } from '@/lib/api'
import { ApiResponse } from '@/types/api.types'
import type {
  CompanyType,
  CompanyTypeListResponse,
  CreateCompanyTypePayload,
  UpdateCompanyTypePayload,
  DeleteCompanyTypeParams,
} from '@/features/admin/types/types/company-type.types'

class CompanyService {
  /**
   * -----------------------------------------------------------------------------
   * Company Types
   * -----------------------------------------------------------------------------
   */

  /**
   * Create a new company type.
   */
  createCompanyType(payload: CreateCompanyTypePayload) {
    return api.post<CompanyType>('/api/company-types', payload)
  }

  /**
   * Get all company types.
   */
  async getCompanyTypes() {
    const response =
      await api.get<ApiResponse<CompanyTypeListResponse>>('/api/company-types')

    return response.data.data
  }

  /**
   * Get a single company type.
   */
  getCompanyTypeById(_id: string) {
    return api.get<ApiResponse<CompanyType>>(`/api/company-types/${_id}`)
  }

  /**
   * Update a company type.
   */
  updateCompanyType(_id: string, payload: UpdateCompanyTypePayload) {
    return api.put<CompanyType>(`/api/company-types/${_id}`, payload)
  }

  /**
   * Delete a company type.
   */
  deleteCompanyType({ _id }: DeleteCompanyTypeParams) {
    return api.delete<void>(`/api/company-types/${_id}`)
  }
}

export const companyService = new CompanyService()
