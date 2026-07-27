'use client'

import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'

import { ROUTES } from '@/config/route'

import { Button } from '@/components/ui/button'
import { Form, FormField } from '@/components/ui/form'

import { AuthStatusCard } from './auth-status-card'
import { PasswordInput } from './password-input'

import {
  setPasswordSchema,
  type SetPasswordFormValues,
} from '../schemas/set-password.schema'

interface PasswordFormProps {
  title: string
  description: string

  submitLabel: string
  submittingLabel: string

  successTitle: string
  successDescription: string

  isPending: boolean

  onSubmit: (password: string) => Promise<void>
}

export function PasswordForm({
  title,
  description,
  submitLabel,
  submittingLabel,
  successTitle,
  successDescription,
  isPending,
  onSubmit,
}: PasswordFormProps) {
  const [completed, setCompleted] = useState(false)

  const form = useForm<SetPasswordFormValues>({
    resolver: zodResolver(setPasswordSchema),

    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  const handleSubmit = async (values: SetPasswordFormValues) => {
    await onSubmit(values.password)

    form.reset()

    setCompleted(true)
  }

  if (completed) {
    return (
      <AuthStatusCard
        title={successTitle}
        description={successDescription}
        primaryAction={{
          label: 'Back to Sign In',
          href: ROUTES.auth.login,
        }}
      />
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-1 mx-auto w-full max-w-md"
    >
      <div className="rounded-2xl border bg-dark p-8 shadow-xl">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>

          <p className="text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="mt-8 space-y-6"
          >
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

            <Button
              type="submit"
              disabled={isPending}
              className="h-10 w-full bg-accent-purple text-white hover:bg-accent-purple-hover"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {submittingLabel}
                </>
              ) : (
                submitLabel
              )}
            </Button>
          </form>
        </Form>
      </div>
    </motion.div>
  )
}
