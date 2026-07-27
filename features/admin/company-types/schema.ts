import { z } from 'zod'
export const companyTypeSchema = z.object({
  
  companyTypeName: z
    .string()
    .trim()
    .min(1, 'Company type name is required.')
    .max(150, 'Company type name cannot exceed 150 characters.'),
})
export type CompanyTypeFormValues = z.infer<typeof companyTypeSchema>
