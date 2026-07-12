'use client'
import Link from 'next/link'
import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { ROUTES } from '@/config/route'

import { Button } from '@/components/ui/button'
import { Form, FormField } from '@/components/ui/form'

import { AuthStatusCard } from './auth-status-card'
import { PasswordInput } from './password-input'

import { useResetPassword } from '../hooks/use-reset-password'
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '../schemas/reset-password.schema'

import type { ResetPasswordRequest } from '../types/auth.types'

interface ResetPasswordFormProps {
  token: string
}

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Reset Password Form
 * -----------------------------------------------------------------------------
 *
 * Responsibilities
 * -----------------------------------------------------------------------------
 * - React Hook Form
 * - Zod Validation
 * - Reset Password API
 * - Success State
 * -----------------------------------------------------------------------------
 */

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [completed, setCompleted] = useState(false)

  const { mutate, isPending } = useResetPassword()

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),

    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = (values: ResetPasswordFormValues) => {
    if (isPending) return

    const payload: ResetPasswordRequest = {
      password: values.password,
    }

    mutate(
      {
        token,
        payload,
      },
      {
        onSuccess: (response) => {
          form.reset()

          setCompleted(true)

          toast.success(response.message)
        },

        onError: (error) => {
          toast.error(error.message)
        },
      },
    )
  }

  if (completed) {
    return (
      <AuthStatusCard
        title="Password Reset Successful"
        description="Your password has been updated successfully. Please sign in using your new password."
        primaryAction={{
          label: 'Back to Sign In',
          href: ROUTES.auth.login,
        }}
      />
    )
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="mx-auto w-full max-w-md"
    >
      <div className="rounded-2xl border bg-dark p-8 shadow-xl">
        {/* Header */}

        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Reset Password</h1>

          <p className="text-sm leading-6 text-muted-foreground">
            Enter your new password below.
          </p>
        </div>

        {/* Form */}

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-8 space-y-6"
          >
            {/* New Password */}

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <PasswordInput
                  field={field}
                  disabled={isPending}
                  required
                  label="New Password"
                  placeholder="Enter your new password"
                />
              )}
            />

            {/* Confirm Password */}

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <PasswordInput
                  field={field}
                  disabled={isPending}
                  required
                  label="Confirm Password"
                  placeholder="Confirm your new password"
                />
              )}
            />

            {/* Submit */}

            <Button
              type="submit"
              disabled={isPending}
              className="h-10 w-full bg-accent-purple text-white transition-colors duration-200 hover:bg-accent-purple-hover"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Resetting Password...
                </>
              ) : (
                'Reset Password'
              )}
            </Button>
          </form>
        </Form>
      </div>
    </motion.div>
  )
}
