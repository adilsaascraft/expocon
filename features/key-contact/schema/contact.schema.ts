import { z } from 'zod'

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, 'Full name is required.')
    .max(150, 'Full name cannot exceed 150 characters.'),

  email: z
    .string()
    .trim()
    .min(1, 'Email is required.')
    .email('Please enter a valid email address.')
    .max(255, 'Email cannot exceed 255 characters.'),

  mobile: z
    .string()
    .trim()
    .min(1, 'Mobile number is required.')
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number.'),

  stateId: z.string().trim().optional().or(z.literal('')),

  companyId: z.string().trim().optional().or(z.literal('')),

  venueId: z.string().trim().optional().or(z.literal('')),

  associationId: z.string().trim().optional().or(z.literal('')),
})

export type ContactFormValues = z.infer<typeof contactSchema>
