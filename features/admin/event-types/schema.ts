import { z } from 'zod'

export const eventTypeSchema = z.object({
  eventTypeName: z
    .string()
    .trim()
    .min(1, 'Event type name is required.')
    .max(150, 'Event type name cannot exceed 150 characters.'),
})

export type EventTypeFormValues = z.infer<typeof eventTypeSchema>
