
import { api } from '@/lib/api'
import { ApiResponse } from '@/types/api.types'
import type {
  AssociationType,
  AssociationTypeListResponse,
  CreateAssociationTypePayload,
  UpdateAssociationTypePayload,
  DeleteAssociationTypeParams,
} from '@/features/admin/types/types/association-type.types'

class AssociationService {
  /**
   * -----------------------------------------------------------------------------
   * Association Types
   * -----------------------------------------------------------------------------
   */

  /**
   * Create a new association type.
   */
  createAssociationType(payload: CreateAssociationTypePayload) {
    return api.post<AssociationType>('/api/association-types', payload)
  }

  /**
   * Get all association types.
   */
  async getAssociationTypes() {
    const response =
      await api.get<ApiResponse<AssociationTypeListResponse>>(
        '/api/association-types'
      )

    return response.data.data
  }

  /**
   * Get a single association type.
   */
  getAssociationTypeById(_id: string) {
    return api.get<ApiResponse<AssociationType>>(
      `/api/association-types/${_id}`
    )
  }

  /**
   * Update an association type.
   */
  updateAssociationType(
    _id: string,
    payload: UpdateAssociationTypePayload
  ) {
    return api.put<AssociationType>(
      `/api/association-types/${_id}`,
      payload
    )
  }

  /**
   * Delete an association type.
   */
  deleteAssociationType({ _id }: DeleteAssociationTypeParams) {
    return api.delete<void>(`/api/association-types/${_id}`)
  }
}

export const associationService = new AssociationService()
