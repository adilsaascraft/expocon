import { api } from '@/lib/api'

import type {
  DeleteStaffParams,
  InviteStaffPayload,
  InviteStaffResponse,
  Staff,
} from '../staff/types/staff.types'
import { ApiResponse } from '@/types/api.types'
import { User } from '../users/types/user.types'

class StaffService {
  /**
   * Invite a new staff member.
   */
  inviteStaff(payload: InviteStaffPayload) {
    return api.post<InviteStaffResponse>('/api/auth/invite/staff', payload)
  }

  /**
   * Get all staff members.
   * Adjust the endpoint if your backend uses a different route.
   */
  async getStaff() {
    const response = await api.get<ApiResponse<Staff[]>>('/api/admin/staffs')

    return response.data.data
  }

  /**
   * Get a single staff member.
   */
  getStaffById(id: string) {
    return api.get<ApiResponse<Staff[]>>(`/api/admin/staffs/${id}`)
  }

  /**
   * Delete a staff member.
   */
  deleteStaff({ id }: DeleteStaffParams) {
    return api.delete<void>(`/api/admin/staffs/${id}`)
  }

  /**
   * Get all users.
   * Adjust the endpoint if your backend uses a different route.
   */

  async getUsers() {
    const response = await api.get<ApiResponse<User[]>>('/api/admin/users')

    return response.data.data
  }
}

export const staffService = new StaffService()
