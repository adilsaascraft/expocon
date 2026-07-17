import { z } from 'zod'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Association Type Schema
 * -----------------------------------------------------------------------------
 */

export const associationTypeSchema = z.object({
  associationTypeName: z
    .string()
    .trim()
    .min(1, 'Association type name is required.')
    .max(150, 'Association type name cannot exceed 150 characters.'),
})

/**
 * -----------------------------------------------------------------------------
 * Types
 * -----------------------------------------------------------------------------
 */

export type AssociationTypeFormValues = z.infer<typeof associationTypeSchema>
