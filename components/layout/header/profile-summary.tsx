'use client'

import { useState } from 'react'
import { Check, Copy, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { ProfileAvatar } from './profile-avatar'

interface ProfileSummaryProps {
  fullName: string
  email: string

  profileImage?: string | null
  lastLoginAt?: string | null

  logoutLoading?: boolean

  onProfile?: () => void
  onLogout?: () => void

  className?: string
}

export function ProfileSummary({
  fullName,
  email,
  profileImage,
  lastLoginAt,
  logoutLoading = false,
  onProfile,
  onLogout,
  className,
}: ProfileSummaryProps) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    if (!email) return

    try {
      await navigator.clipboard.writeText(email)

      setCopied(true)

      toast.success('Email copied to clipboard')

      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy email')
    }
  }

  return (
    <div
      className={cn('flex flex-col items-center gap-4 text-center', className)}
    >
      <ProfileAvatar src={profileImage} fullName={fullName} size="xl" />

      <div className="w-full space-y-3">
        <div>
          <h2 className="text-lg font-semibold">{fullName || 'User'}</h2>

          <div className="mt-2 flex items-center justify-center gap-1">
            <p className="break-all text-sm text-muted-foreground">
              {email || 'Email not available'}
            </p>

            {email && (
              <button
                type="button"
                onClick={copyEmail}
                className="rounded-md p-1 hover:bg-muted transition-colors"
                aria-label="Copy email"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
            )}
          </div>

          {lastLoginAt && (
            <div className="mt-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Last Login
              </p>

              <p className="text-sm text-foreground">
                {new Date(lastLoginAt).toLocaleString()}
              </p>
            </div>
          )}
        </div>
        <div className="flex justify-center px-4 pt-2">
          <div className="flex w-full gap-2">
            <Button variant="outline" className="flex-1" onClick={onProfile}>
              My Profile
            </Button>

            <Button
              className="flex-1"
              variant="destructive"
              onClick={onLogout}
              disabled={logoutLoading}
            >
              {logoutLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing Out
                </>
              ) : (
                'Sign Out'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
