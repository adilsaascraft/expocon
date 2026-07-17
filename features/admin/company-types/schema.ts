import { string, z } from 'zod'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Company Type Schema
 * -----------------------------------------------------------------------------
 */

export const companyTypeSchema = z.object({
  
  companyTypeName: z
    .string()
    .trim()
    .min(1, 'Company type name is required.')
    .max(150, 'Company type name cannot exceed 150 characters.'),
})

/**
 * -----------------------------------------------------------------------------
 * Types
 * -----------------------------------------------------------------------------
 */

export type CompanyTypeFormValues = z.infer<typeof companyTypeSchema>
