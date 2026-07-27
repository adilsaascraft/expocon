import { z } from 'zod'

const MAX_LOGO_SIZE = 2 * 1024 * 1024 // 2 MB

const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/svg',
  'image/webp',
]

export const advertisementSchema = z.object({
  advertisementLocationId: z
    .string()
    .trim()
    .min(1, 'Advertisement location is required.'),

  uploadAdvertisementLogo: z
    .instanceof(File)
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
      'Only JPG, JPEG and PNG files are allowed.',
    )
    .refine(
      (file) => file.size <= MAX_LOGO_SIZE,
      'Logo size must be less than or equal to 2 MB.',
    )
    .optional()
    .nullable(),
})

export type AdvertisementFormValues = z.infer<typeof advertisementSchema>
