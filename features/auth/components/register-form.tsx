'use client'

import { useState } from 'react'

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

import { useRegister } from '../hooks/use-register'
import {
  registerSchema,
  type RegisterFormValues,
} from '../schemas/register.schema'

import type { RegisterRequest } from '../types/auth.types'

import { AuthStatusCard } from './auth-status-card'
import { PasswordInput } from './password-input'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Register Form
 * -----------------------------------------------------------------------------
 *
 * Responsibilities
 * -----------------------------------------------------------------------------
 * - React Hook Form
 * - Zod Validation
 * - Register API
 * - Success UI
 * -----------------------------------------------------------------------------
 */

export function RegisterForm() {
  const [registered, setRegistered] = useState(false)

  const [registeredEmail, setRegisteredEmail] = useState('')

  const { mutate, isPending } = useRegister()

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      fullName: '',
      email: '',
      mobile: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = (values: RegisterFormValues) => {
    if (isPending) return

    const payload: RegisterRequest = {
      fullName: values.fullName,
      email: values.email,
      password: values.password,
    }

    mutate(payload, {
      onSuccess: (response) => {
        setRegisteredEmail(values.email)

        form.reset()

        setRegistered(true)

        toast.success(response.message)
      },

      onError: (error) => {
        toast.error(error.message)
      },
    })
  }

  if (registered) {
    return (
      <AuthStatusCard
        title="Registration Successful"
        email={registeredEmail}
        description="Your account has been created successfully. We've sent a verification link to your email address. Please verify your email before signing in."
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
      className="p-1 mx-auto w-full max-w-md"
    >
      <div className="rounded-2xl border bg-dark p-8 shadow-xl">
        {/* Header */}

        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Create your account
          </h1>

          <p className="text-sm leading-6 text-muted-foreground">
            Join ExpoCon to discover conferences, exhibitions, organizers,
            venues, and suppliers across India.
          </p>
        </div>

        {/* Form */}

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-8 space-y-6"
          >
            {/* Full Name */}

            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Full Name <span className="text-destructive">*</span>
                  </FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email */}

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Email Address <span className="text-destructive">*</span>
                  </FormLabel>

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

            {/* Mobile Number */}
            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Mobile Number <span className="text-destructive">*</span>
                  </FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={10}
                      placeholder="Enter your mobile number"
                      disabled={isPending}
                      onChange={(e) => {
                        // Allow only digits and limit to 10 characters
                        const value = e.target.value
                          .replace(/\D/g, '')
                          .slice(0, 10)
                        field.onChange(value)
                      }}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password */}

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <PasswordInput
                  field={field}
                  label="Password"
                  placeholder="Create a password"
                  disabled={isPending}
                  required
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
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  disabled={isPending}
                  required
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
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
          </form>
        </Form>

        <p className="mt-3 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link
            href={ROUTES.auth.login}
            className="font-medium text-inverse transition-colors hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </motion.div>
  )
}
