import { api } from '@/lib/api'
import { ApiResponse } from '@/types/api.types'
import { User } from '../users/types/user.types'

class UserService {

  /**
   * Get all users.
   * Adjust the endpoint if your backend uses a different route.
   */

  async getUsers() {
    const response = await api.get<ApiResponse<User[]>>('/api/admin/users')

    return response.data.data
  }
}

export const userService = new UserService()
