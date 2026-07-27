import { z } from 'zod'

export const associationSchema = z.object({
  associationName: z
    .string()
    .trim()
    .min(1, 'Association name is required.')
    .max(150, 'Association name cannot exceed 150 characters.'),

  associationTypeId: z.string().trim().min(1, 'Association type is required.'),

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
})

export type AssociationFormValues = z.infer<typeof associationSchema>
