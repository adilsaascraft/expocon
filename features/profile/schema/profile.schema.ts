import { z } from 'zod'

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2 MB

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png'] as const

/**
 * -----------------------------------------------------------------------------
 * Update Profile
 * -----------------------------------------------------------------------------
 */

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Full name must be at least 3 characters.')
    .max(100, 'Full name cannot exceed 100 characters.'),

  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number.'),
})

/**
 * -----------------------------------------------------------------------------
 * Profile Image
 * -----------------------------------------------------------------------------
 */

export const profileImageSchema = z.object({
  profileImage: z
    .instanceof(File, {
      message: 'Please select an image.',
    })
    .refine(
      (file) => file.size <= MAX_FILE_SIZE,
      'Image size must not exceed 2 MB.',
    )
    .refine(
      (file) =>
        ACCEPTED_IMAGE_TYPES.includes(
          file.type as (typeof ACCEPTED_IMAGE_TYPES)[number],
        ),
      'Only JPG, JPEG and PNG images are allowed.',
    ),
})

/**
 * -----------------------------------------------------------------------------
 * Types
 * -----------------------------------------------------------------------------
 */

export type ProfileFormValues = z.infer<typeof profileSchema>

export type ProfileImageFormValues = z.infer<typeof profileImageSchema>
