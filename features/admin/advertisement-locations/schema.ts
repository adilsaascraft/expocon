import { z } from 'zod'

export const advertisementLocationSchema = z.object({
  advertisementLocationName: z
    .string()
    .trim()
    .min(1, 'Advertisement location name is required.')
    .max(150, 'Advertisement location name cannot exceed 150 characters.'),
})

export type AdvertisementLocationFormValues = z.infer<
  typeof advertisementLocationSchema
>