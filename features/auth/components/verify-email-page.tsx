'use client'

import { Loader2 } from 'lucide-react'

import { ROUTES } from '@/config/route'

import { AppLoader } from '@/components/common/app-loader'

import { AuthStatusCard } from './auth-status-card'

import { useVerifyEmail } from '../hooks/use-verify-email'

interface VerifyEmailPageProps {
  token: string
}

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Verify Email Page
 * -----------------------------------------------------------------------------
 *
 * Responsibilities
 * -----------------------------------------------------------------------------
 * - Verify email token automatically
 * - Show loading state
 * - Show success state
 * - Show error state
 * -----------------------------------------------------------------------------
 */

export function VerifyEmailPage({ token }: VerifyEmailPageProps) {
  const { data, isPending, isError, error } = useVerifyEmail(token)

  if (isPending) {
    return (
      <main className="container flex min-h-screen items-center justify-center py-12">
        <div className="p-1 w-full max-w-md">
          <AppLoader
            title="Verifying your email..."
            description="Please wait while we verify your email address."
          />
        </div>
      </main>
    )
  }

  if (isError) {
    return (
      <main className="container flex min-h-screen items-center justify-center py-12">
        <div className="w-full max-w-md">
          <AuthStatusCard
            status="error"
            title="Verification Failed"
            description={
              error.message ||
              'This verification link is invalid or has expired.'
            }
            primaryAction={{
              label: 'Back to Sign In',
              href: ROUTES.auth.login,
            }}
          />
        </div>
      </main>
    )
  }

  return (
    <main className="container flex min-h-screen items-center justify-center py-12">
      <div className="w-full max-w-md">
        <AuthStatusCard
          status="success"
          title="Email Verified"
          description={
            data.message ||
            'Your email address has been verified successfully. You can now sign in.'
          }
          primaryAction={{
            label: 'Sign In',
            href: ROUTES.auth.login,
          }}
        />
      </div>
    </main>
  )
}
