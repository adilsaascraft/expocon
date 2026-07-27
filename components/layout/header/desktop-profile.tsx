'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

import type { NavigationGroup } from '@/constants/routes/role-based-navigation'
import type { UserRole } from '@/features/auth/types/auth.types'

import { ProfileAvatar } from './profile-avatar'
import { ProfileMenu } from './profile-menu'

interface DesktopProfileProps {
  fullName: string
  email: string

  profileImage?: string | null

  role: UserRole

  lastLoginAt?: string | null

  logoutLoading?: boolean

  navigation: NavigationGroup[]

  onLogout: () => void
}

export function DesktopProfile({
  fullName,
  email,
  profileImage,
  role,
  lastLoginAt,
  logoutLoading,
  navigation,
  onLogout,
}: DesktopProfileProps) {
  const [open, setOpen] = useState(false)

  const router = useRouter()

  const handleProfile = () => {
    setOpen(false)
    router.push(`/${role}/profile/myprofile`)
  }

  const handleLogout = () => {
    setOpen(false)
    onLogout()
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            type="button"
            aria-label="Open profile menu"
            className="rounded-full outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        }
      >
        <ProfileAvatar src={profileImage} fullName={fullName} />
      </SheetTrigger>

      <SheetContent side="right" className="w-full sm:max-w-sm">
        <SheetHeader>
          <SheetTitle>My Account</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 pb-4">
          <ProfileMenu
            fullName={fullName}
            email={email}
            profileImage={profileImage}
            role={role}
            lastLoginAt={lastLoginAt}
            logoutLoading={logoutLoading}
            navigation={navigation}
            onProfile={handleProfile}
            onLogout={handleLogout}
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
