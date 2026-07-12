import { z } from 'zod'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Login Schema
 * -----------------------------------------------------------------------------
 *
 * Client-side validation for the login form.
 * -----------------------------------------------------------------------------
 */

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required.')
    .email('Please enter a valid email address.')
    .max(255, 'Email cannot exceed 255 characters.'),

  password: z
    .string()
    .min(1, 'Password is required.')
    .max(100, 'Password cannot exceed 100 characters.'),
})

/**
 * Form values inferred from the schema.
 */
export type LoginFormValues = z.infer<typeof loginSchema>
