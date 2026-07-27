import { z } from 'zod'

export const stateSchema = z.object({
  state: z
    .string()
    .trim()
    .min(1, 'State name is required.')
    .max(150, 'State name cannot exceed 150 characters.'),
})

export type StateFormValues = z.infer<typeof stateSchema>
