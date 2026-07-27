import { z } from 'zod'

const MAX_PHOTO_SIZE = 2 * 1024 * 1024 // 2 MB
const MAX_LAYOUT_SIZE = 2 * 1024 * 1024 // 2 MB

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png']
const ACCEPTED_LAYOUT_TYPES = ['application/pdf']

export const venueSchema = z.object({
  venueName: z
    .string()
    .trim()
    .min(1, 'Venue name is required.')
    .max(150, 'Venue name cannot exceed 150 characters.'),

  stateId: z.string().trim().min(1, 'State is required.'),

  city: z
    .string()
    .trim()
    .min(1, 'City is required.')
    .max(100, 'City cannot exceed 100 characters.'),

  address: z
    .string()
    .trim()
    .min(1, 'Address is required.')
    .max(500, 'Address cannot exceed 500 characters.'),

  website: z
    .string()
    .trim()
    .min(1, 'Website is required.')
    .max(255, 'Website cannot exceed 255 characters.')
    .url('Please enter a valid website URL.'),

  featured: z.boolean(),

  mapLink: z
    .string()
    .trim()
    .url('Please enter a valid map URL.')
    .optional()
    .or(z.literal('')),

  phone: z
    .string()
    .trim()
    .max(20, 'Phone number cannot exceed 20 characters.')
    .optional()
    .or(z.literal('')),

  uploadVenuePhoto: z
    .instanceof(File)
    .nullable()
    .refine(
      (file) => file === null || ACCEPTED_IMAGE_TYPES.includes(file.type),
      'Only JPG, JPEG and PNG files are allowed.',
    )
    .refine(
      (file) => file === null || file.size <= MAX_PHOTO_SIZE,
      'Venue photo size must be less than or equal to 2 MB.',
    ),

  uploadVenueLayout: z
    .instanceof(File)
    .refine(
      (file) => ACCEPTED_LAYOUT_TYPES.includes(file.type),
      'Only PDF files are allowed.',
    )
    .refine(
      (file) => file.size <= MAX_LAYOUT_SIZE,
      'Venue layout size must be less than or equal to 2 MB.',
    )
    .optional()
    .nullable(),
})

export type VenueFormValues = z.infer<typeof venueSchema>
