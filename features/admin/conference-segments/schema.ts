import { z } from 'zod'

export const conferenceSegmentSchema = z.object({
  conferenceSegmentName: z
    .string()
    .trim()
    .min(1, 'Conference segment name is required.')
    .max(150, 'Conference segment name cannot exceed 150 characters.'),
})

export type ConferenceSegmentFormValues = z.infer<
  typeof conferenceSegmentSchema
>
