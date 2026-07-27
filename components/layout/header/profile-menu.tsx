'use client'

import { Separator } from '@/components/ui/separator'

import type { NavigationGroup } from '@/constants/routes/role-based-navigation'
import type { UserRole } from '@/features/auth/types/auth.types'

import { ProfileSummary } from './profile-summary'
import { RoleNavigation } from './role-navigation'

interface ProfileMenuProps {
  fullName: string
  email: string

  profileImage?: string | null

  role: UserRole

  lastLoginAt?: string | null

  logoutLoading?: boolean

  navigation: NavigationGroup[]

  onProfile: () => void

  onLogout: () => void
}

export function ProfileMenu({
  fullName,
  email,
  profileImage,
  role,
  lastLoginAt,
  logoutLoading,
  navigation,
  onProfile,
  onLogout,
}: ProfileMenuProps) {
  return (
    <div className="flex h-full flex-col">
      <ProfileSummary
        fullName={fullName}
        email={email}
        profileImage={profileImage}
        lastLoginAt={lastLoginAt}
        logoutLoading={logoutLoading}
        onProfile={onProfile}
        onLogout={onLogout}
        className="pb-4"
      />

      <Separator className="my-4" />

      <div className="custom-scroll flex-1 overflow-y-auto pb-6 pr-2">
        <RoleNavigation role={role} />
      </div>
    </div>
  )
}
