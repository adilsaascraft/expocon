import { z } from 'zod'

export const inviteStaffSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Full name must be at least 3 characters.')
    .max(100, 'Full name cannot exceed 100 characters.'),

  email: z.string().trim().email('Please enter a valid email address.'),

  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number.'),
})

export type InviteStaffFormValues = z.infer<typeof inviteStaffSchema>
