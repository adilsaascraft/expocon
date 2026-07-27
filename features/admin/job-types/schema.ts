import { z } from 'zod'

export const jobTypeSchema = z.object({
  jobTypeName: z
    .string()
    .trim()
    .min(1, 'Job type name is required.')
    .max(150, 'Job type name cannot exceed 150 characters.'),
})

export type JobTypeFormValues = z.infer<typeof jobTypeSchema>
