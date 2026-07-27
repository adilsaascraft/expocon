'use client'

import Link from 'next/link'

import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { ROUTES } from '@/config/route'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

import { useForgotPassword } from '../hooks/use-forgot-password'
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from '../schemas/forgot-password.schema'
import { useState } from 'react'
import { AuthStatusCard } from './auth-status-card'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Forgot Password Form
 * -----------------------------------------------------------------------------
 *
 * Responsibilities
 * -----------------------------------------------------------------------------
 * - React Hook Form
 * - Zod Validation
 * - Forgot Password API
 * -----------------------------------------------------------------------------
 */

export function ForgotPasswordForm() {
  const { mutate, isPending } = useForgotPassword()
  const [emailSent, setEmailSent] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState('')

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),

    defaultValues: {
      email: '',
    },
  })

  const onSubmit = (values: ForgotPasswordFormValues) => {
    if (isPending) return

    mutate(values, {
      onSuccess: (response) => {
        setSubmittedEmail(values.email)
        setEmailSent(true)

        form.reset()

        toast.success(response.data.message)
      },

      onError: (error) => {
        toast.error(error.message)
      },
    })
  }

  if (emailSent) {
    return (
      <AuthStatusCard
        title="Check your email"
        email={submittedEmail}
        description="If an account exists for this email address, we've sent a password reset link. Please check your inbox and spam folder."
        primaryAction={{
          label: 'Try another email',
          onClick: () => setEmailSent(false),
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
          <h1 className="text-3xl font-bold tracking-tight">Forgot Password</h1>

          <p className="text-sm leading-6 text-muted-foreground">
            Enter your email address and we'll send you a password reset link.
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-8 space-y-6"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={isPending}
              className="h-10 w-full bg-accent-purple text-white transition-colors duration-200 hover:bg-accent-purple-hover"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Reset Link'
              )}
            </Button>
          </form>
        </Form>

        <p className="mt-3 text-center text-sm text-muted-foreground">
          Remember your password?{' '}
          <Link
            href={ROUTES.auth.login}
            className="font-medium text-inverse transition-colors hover:underline"
          >
            Back to Sign In
          </Link>
        </p>
      </div>
    </motion.div>
  )
}
