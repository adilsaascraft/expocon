import { z } from 'zod'

export const conferenceTypeSchema = z.object({
  conferenceTypeName: z
    .string()
    .trim()
    .min(1, 'Conference type name is required.')
    .max(150, 'Conference type name cannot exceed 150 characters.'),
})

export type ConferenceTypeFormValues = z.infer<typeof conferenceTypeSchema>
