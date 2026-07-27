import { z } from 'zod'

export const associationTypeSchema = z.object({
  associationTypeName: z
    .string()
    .trim()
    .min(1, 'Association type name is required.')
    .max(150, 'Association type name cannot exceed 150 characters.'),
})

export type AssociationTypeFormValues = z.infer<
  typeof associationTypeSchema
>