import { z } from 'zod'

const MAX_LOGO_SIZE = 2 * 1024 * 1024 // 2 MB

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png']

export const exhibitionSchema = z
  .object({
    eventTypeId: z.string().trim().min(1, 'Event type is required.'),

    eventName: z
      .string()
      .trim()
      .min(1, 'Event name is required.')
      .max(150, 'Event name cannot exceed 150 characters.'),

    eventShortName: z
      .string()
      .trim()
      .min(1, 'Event short name is required.')
      .max(50, 'Event short name cannot exceed 50 characters.'),

    startDate: z.coerce.date({
      message: 'Start date time is required',
    }),

    endDate: z.coerce.date({
      message: 'Start date time is required',
    }),

    month: z.string().trim().min(1, 'Month is required.'),

    year: z.string().trim().min(1, 'Year is required.'),

    entryTypeId: z.string().trim().min(1, 'Entry type is required.'),

    stateId: z.string().trim().min(1, 'State is required.'),

    city: z
      .string()
      .trim()
      .min(1, 'City is required.')
      .max(100, 'City cannot exceed 100 characters.'),

    venueId: z.string().trim().optional().or(z.literal('')),

    website: z
      .string()
      .trim()
      .min(1, 'Website is required.')
      .max(255, 'Website cannot exceed 255 characters.')
      .url('Please enter a valid website URL.'),

    companyId: z.string().trim().optional().or(z.literal('')),

    exhibitionTypeId: z.string().trim().optional().or(z.literal('')),

    uploadEventLogo: z
      .instanceof(File)
      .refine(
        (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
        'Only JPG, JPEG and PNG files are allowed.',
      )
      .refine(
        (file) => file.size <= MAX_LOGO_SIZE,
        'Logo size must be less than or equal to 2 MB.',
      )
      .optional()
      .nullable(),

    frequency: z
      .string()
      .trim()
      .max(100, 'Frequency cannot exceed 100 characters.')
      .optional()
      .or(z.literal('')),

    aboutExhibition: z
      .string()
      .trim()
      .max(5000, 'About exhibition cannot exceed 5000 characters.')
      .optional()
      .or(z.literal('')),

    exhibitorProfile: z
      .string()
      .trim()
      .max(5000, 'Exhibitor profile cannot exceed 5000 characters.')
      .optional()
      .or(z.literal('')),

    speciality: z
      .string()
      .trim()
      .max(5000, 'Speciality cannot exceed 5000 characters.')
      .optional()
      .or(z.literal('')),

    visitorProfile: z
      .string()
      .trim()
      .max(5000, 'Visitor profile cannot exceed 5000 characters.')
      .optional()
      .or(z.literal('')),
  })
  .superRefine((data, ctx) => {
    if (data.endDate < data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['endDate'],
        message: 'End date must be after or equal to the start date.',
      })
    }
  })

export type ExhibitionFormValues = z.infer<typeof exhibitionSchema>
