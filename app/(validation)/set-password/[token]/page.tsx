'use client'

import { useParams } from 'next/navigation'

import { ROUTES } from '@/config/route'

import { AuthStatusCard } from '@/features/auth/components/auth-status-card'
import { SetPasswordForm } from '@/features/auth/components/set-password-form'

export default function SetPasswordPage() {
  const params = useParams()

  const token = params.token as string | undefined

  if (!token) {
    return (
      <AuthStatusCard
        title="Invalid Invitation"
        description="The invitation link is invalid or incomplete."
        primaryAction={{
          label: 'Back to Sign In',
          href: ROUTES.auth.login,
        }}
      />
    )
  }

  return <SetPasswordForm token={token} />
}
