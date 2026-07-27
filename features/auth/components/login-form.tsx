'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { getDashboardRoute, ROUTES } from '@/config/route'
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
import { useLogin } from '../hooks/use-login'
import { loginSchema } from '../schemas/login.schema'
import { PasswordInput } from './password-input'
import type { LoginRequest } from '../types/auth.types'


/**
 * -----------------------------------------------------------------------------
 * ExpoCon Login Form
 * -----------------------------------------------------------------------------
 *
 * Responsibilities
 * -----------------------------------------------------------------------------
 * - React Hook Form
 * - Zod Validation
 * - Login API
 * - Redirect
 * - Backend Error UI
 * -----------------------------------------------------------------------------
 */

export function LoginForm() {
  const router = useRouter()

  const searchParams = useSearchParams()

  const redirect = searchParams.get('redirect')

  const [isRedirecting, setIsRedirecting] = useState(false)

  const { mutate, isPending } = useLogin()

  const form = useForm<LoginRequest>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: LoginRequest) => {
    if (isPending || isRedirecting) {
      return
    }

    mutate(values, {
      onSuccess: (response) => {
        setIsRedirecting(true)

        toast.success(response.message)

        const destination =
          redirect ?? getDashboardRoute(response.data.user.role)

        router.replace(destination)
      },

      onError: (error) => {
        toast.error(error.message)
      },
    })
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
        {/* ------------------------------------------------------------------ */}
        {/* Header                                                             */}
        {/* ------------------------------------------------------------------ */}

        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome to ExpoCon
          </h1>

          <p className="text-sm leading-6 text-muted-foreground">
            Sign in to add exhibitions, conferences, venues, associations and
            companies across India.
          </p>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Form                                                               */}
        {/* ------------------------------------------------------------------ */}

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-8 space-y-6"
          >
            {/* -------------------------------------------------------------- */}
            {/* Email                                                         */}
            {/* -------------------------------------------------------------- */}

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
                      disabled={isPending || isRedirecting}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* -------------------------------------------------------------- */}
            {/* Password                                                       */}
            {/* -------------------------------------------------------------- */}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Password</span>

                <Link
                  href={ROUTES.auth.forgotPassword}
                  className="text-sm text-inverse transition-colors hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <PasswordInput
                    field={field}
                    disabled={isPending || isRedirecting}
                    required
                  />
                )}
              />
            </div>

            {/* -------------------------------------------------------------- */}
            {/* Submit                                                        */}
            {/* -------------------------------------------------------------- */}

            <Button
              type="submit"
              disabled={isPending || isRedirecting}
              className="h-10 w-full bg-accent-purple text-white transition-colors duration-200 hover:bg-accent-purple-hover"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : isRedirecting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Redirecting...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>
        </Form>

        {/* <p className="text-sm text-muted-foreground mt-3 text-center">
          Don't have an account?{' '}
          <Link
            href={ROUTES.auth.signup}
            className="font-medium text-inverse transition-colors hover:underline"
          >
            Sign up
          </Link>
        </p> */}
      </div>
    </motion.div>
  )
}
