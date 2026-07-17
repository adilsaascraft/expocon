'use client'

import Link from 'next/link'

import { LogOut } from 'lucide-react'

import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'

import { ProfileSummary } from './profile-summary'
import { UserRole } from '@/features/auth/types/auth.types'

interface NavigationItem {
  label: string
  href: string
}

interface ProfileMenuProps {
  fullName: string
  email: string

  profileImage?: string | null

  role?: UserRole

  navigation: NavigationItem[]

  onLogout: () => void
}

export function ProfileMenu({
  fullName,
  email,
  profileImage,
  role,
  navigation,
  onLogout,
}: ProfileMenuProps) {
  return (
    <div className="flex h-full flex-col">
      {/* ------------------------------------------------------------------ */}
      {/* Profile                                                            */}
      {/* ------------------------------------------------------------------ */}

      <ProfileSummary
        fullName={fullName}
        email={email}
        profileImage={profileImage}
        role={role}
        className="pb-6"
      />

      <Separator />

      {/* ------------------------------------------------------------------ */}
      {/* Navigation                                                         */}
      {/* ------------------------------------------------------------------ */}

      <nav className="flex-1 py-6">
        <ul className="space-y-2">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Separator />

      {/* ------------------------------------------------------------------ */}
      {/* Logout                                                             */}
      {/* ------------------------------------------------------------------ */}

      <Button
        type="button"
        variant="ghost"
        className="mt-6 w-full justify-start text-destructive hover:text-destructive"
        onClick={onLogout}
      >
        <LogOut className="mr-2 h-4 w-4" />
        Logout
      </Button>
    </div>
  )
}
