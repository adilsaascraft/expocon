import { z } from 'zod'

export const exhibitionTypeSchema = z.object({
  exhibitionTypeName: z
    .string()
    .trim()
    .min(1, 'Exhibition type name is required.')
    .max(150, 'Exhibition type name cannot exceed 150 characters.'),
})

export type ExhibitionTypeFormValues = z.infer<typeof exhibitionTypeSchema>
