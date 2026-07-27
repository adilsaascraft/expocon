import { z } from 'zod'

const MAX_LOGO_SIZE = 2 * 1024 * 1024 // 2 MB

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png']

export const conferenceSchema = z
  .object({
    conferenceTypeId: z.string().trim().min(1, 'Conference type is required.'),

    conferenceName: z
      .string()
      .trim()
      .min(1, 'Conference name is required.')
      .max(150, 'Conference name cannot exceed 150 characters.'),

    conferenceShortName: z
      .string()
      .trim()
      .min(1, 'Conference short name is required.')
      .max(50, 'Conference short name cannot exceed 50 characters.'),

    startDate: z.coerce.date({
      message: 'Start date is required.',
    }),

    endDate: z.coerce.date({
      message: 'End date is required.',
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

    conferenceSegmentId: z.string().trim().optional().or(z.literal('')),

    associationId: z.string().trim().optional().or(z.literal('')),

    uploadConferenceLogo: z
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

    committeeMember: z
      .string()
      .trim()
      .max(5000, 'Committee member cannot exceed 5000 characters.')
      .optional()
      .or(z.literal('')),

    frequency: z
      .string()
      .trim()
      .max(100, 'Frequency cannot exceed 100 characters.')
      .optional()
      .or(z.literal('')),

    aboutConference: z
      .string()
      .trim()
      .max(5000, 'About conference cannot exceed 5000 characters.')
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

export type ConferenceFormValues = z.infer<typeof conferenceSchema>
