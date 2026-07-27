import { api } from '@/lib/api/client'
import type { ApiResponse } from '@/types/api.types'
import type {
  ChangePasswordPayload,
  UpdateProfilePayload,
  UploadProfileImagePayload,
  UserProfile,
  UserProfileResponse,
} from '../types/profile.types'

/**
 * -----------------------------------------------------------------------------
 * Profile Service
 * -----------------------------------------------------------------------------
 */

export const profileService = {
  /**
   * ---------------------------------------------------------------------------
   * Get Profile
   * ---------------------------------------------------------------------------
   */
  getProfile() {
    return api.get<UserProfileResponse>('/api/users/profile')
  },


updateProfile(payload: UpdateProfilePayload) {
  return api.put<ApiResponse<UserProfile>>(
    '/api/users/profile',
    payload,
  )
},

uploadProfileImage({ profileImage }: UploadProfileImagePayload) {
  const formData = new FormData()

  formData.append('profileImage', profileImage)

  return api.patch<ApiResponse<UserProfile>>(
    '/api/users/profile/image',
    formData,
  )
},

removeProfileImage() {
  return api.delete<ApiResponse<UserProfile>>(
    '/api/users/profile/image',
  )
},

  /**
   * ---------------------------------------------------------------------------
   * Change Password
   * ---------------------------------------------------------------------------
   */
  changePassword(payload: ChangePasswordPayload) {
    return api.patch<null>('/api/users/change-password', payload)
  },
}
