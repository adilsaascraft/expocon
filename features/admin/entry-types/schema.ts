import { z } from 'zod'

export const entryTypeSchema = z.object({
  entryTypeName: z
    .string()
    .trim()
    .min(1, 'Entry type name is required.')
    .max(150, 'Entry type name cannot exceed 150 characters.'),
})

export type EntryTypeFormValues = z.infer<typeof entryTypeSchema>
