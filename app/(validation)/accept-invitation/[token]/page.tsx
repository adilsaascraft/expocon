'use client'

import { useEffect } from 'react'

import { Loader2 } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'

import { ROUTES } from '@/config/route'

import { AuthStatusCard } from '@/features/auth/components/auth-status-card'
import { useAcceptInvitation } from '@/features/auth/hooks/use-accept-invitation'

export default function AcceptInvitationPage() {
  const router = useRouter()
  const params = useParams()

  const token = params.token as string

  const { isLoading, isSuccess, isError, error } = useAcceptInvitation({
    token,
  })

  useEffect(() => {
    if (!isSuccess) return

    router.replace(`${ROUTES.auth.setPassword}/${token}`)
  }, [isSuccess, router, token])

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent-purple" />
      </div>
    )
  }

  if (isError) {
    return (
      <AuthStatusCard
        title="Invitation Invalid"
        description={
          error.message || 'This invitation link is invalid or has expired.'
        }
        primaryAction={{
          label: 'Back to Sign In',
          href: ROUTES.auth.login,
        }}
      />
    )
  }

  return null
}
