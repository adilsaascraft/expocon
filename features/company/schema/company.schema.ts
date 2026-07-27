import { z } from 'zod'

const MAX_LOGO_SIZE = 2 * 1024 * 1024 // 2 MB

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png']

export const companySchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(1, 'Company name is required.')
    .max(150, 'Company name cannot exceed 150 characters.'),

  companyEmail: z
    .string()
    .trim()
    .min(1, 'Company email is required.')
    .max(150, 'Company email cannot exceed 150 characters.')
    .email('Please enter a valid email address.'),

  companyTypeId: z.string().trim().min(1, 'Company type is required.'),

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

  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid mobile number.')
    .optional()
    .or(z.literal('')),

  uploadLogo: z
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

export type CompanyFormValues = z.infer<typeof companySchema>
