import type { AuthUser } from '@/features/auth/types/auth.types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Profile Types
 * -----------------------------------------------------------------------------
 */

/**
 * -----------------------------------------------------------------------------
 * User Profile
 * -----------------------------------------------------------------------------
 *
 * The authenticated user and profile represent the same entity.
 * Reuse AuthUser to avoid duplicate models.
 * -----------------------------------------------------------------------------
 */

export type UserProfile = AuthUser

export type UserProfileResponse = UserProfile

/**
 * -----------------------------------------------------------------------------
 * Update Profile Payload
 * -----------------------------------------------------------------------------
 */

export interface UpdateProfilePayload {
  fullName: string
  mobile: string
}

/**
 * -----------------------------------------------------------------------------
 * Upload Profile Image Payload
 * -----------------------------------------------------------------------------
 */

export interface UploadProfileImagePayload {
  profileImage: File
}

/**
 * -----------------------------------------------------------------------------
 * Change Password Payload
 * -----------------------------------------------------------------------------
 */

export interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
}

/**
 * -----------------------------------------------------------------------------
 * Form Values
 * -----------------------------------------------------------------------------
 */

export type ProfileFormValues = UpdateProfilePayload

export type ChangePasswordFormValues = ChangePasswordPayload
