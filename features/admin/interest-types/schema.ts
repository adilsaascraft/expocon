import { z } from 'zod'

export const interestedAsSchema = z.object({
  interestedAsName: z
    .string()
    .trim()
    .min(1, 'Interested As name is required.')
    .max(150, 'Interested As name cannot exceed 150 characters.'),
})

export type InterestedAsFormValues = z.infer<typeof interestedAsSchema>
