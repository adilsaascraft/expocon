'use client'

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

import { ProfileAvatar } from './profile-avatar'
import { ProfileMenu } from './profile-menu'

import type { UserRole } from '@/features/auth/types/auth.types'

interface NavigationItem {
  label: string
  href: string
}

interface DesktopProfileProps {
  fullName: string
  email: string

  profileImage?: string | null

  role: UserRole

  navigation: NavigationItem[]

  onLogout: () => void
}

export function DesktopProfile({
  fullName,
  email,
  profileImage,
  role,
  navigation,
  onLogout,
}: DesktopProfileProps) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <button
            type="button"
            className="rounded-full outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Open profile menu"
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
            navigation={navigation}
            onLogout={onLogout}
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
