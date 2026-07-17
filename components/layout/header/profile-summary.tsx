'use client'

import { BadgeCheck } from 'lucide-react'

import { cn } from '@/lib/utils'

import { ProfileAvatar } from './profile-avatar'

import type { UserRole } from '@/features/auth/types/auth.types'

interface ProfileSummaryProps {
  fullName: string
  email: string

  profileImage?: string | null

  role?: UserRole

  className?: string
}

const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrator',
  partner: 'Partner',
  staff: 'Staff',
  user: 'User',
}

export function ProfileSummary({
  fullName,
  email,
  profileImage,
  role,
  className,
}: ProfileSummaryProps) {
  return (
    <div
      className={cn('flex flex-col items-center gap-4 text-center', className)}
    >
      <ProfileAvatar src={profileImage} fullName={fullName} size="xl" />

      <div className="space-y-1">
        <h2 className="text-lg font-semibold leading-none">{fullName}</h2>

        <p className="break-all text-sm text-muted-foreground">{email}</p>

        {role && (
          <div className="flex justify-center pt-1">
            <span className="inline-flex items-center gap-1 rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              <BadgeCheck className="h-3.5 w-3.5" />
              {ROLE_LABELS[role]}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
