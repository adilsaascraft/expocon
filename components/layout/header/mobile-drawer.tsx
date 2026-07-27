'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, LogIn, Compass } from 'lucide-react'

import { ROUTES } from '@/config/route'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

import { ProfileSummary } from './profile-summary'
import { RoleNavigation } from './role-navigation'

import type { UserRole } from '@/features/auth/types/auth.types'


interface MobileDrawerProps {
  authenticated: boolean

  fullName?: string
  email?: string
  profileImage?: string | null
  role?: UserRole
  lastLoginAt?: string | null

  logoutLoading?: boolean

  onLogout: () => void
}

export function MobileDrawer({
  authenticated,
  fullName,
  email,
  profileImage,
  role,
  lastLoginAt,
  logoutLoading,
  onLogout,
}: MobileDrawerProps) {
  const pathname = usePathname()
  const router = useRouter()

  const [open, setOpen] = useState(false)

  const handleProfile = () => {
    if (!role) return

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
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <Menu className="mr-4 h-6 w-6" />
      </SheetTrigger>

      <SheetContent side="right" className="flex w-80 flex-col">
        <SheetHeader>
          <SheetTitle className="font-bold">My Account</SheetTitle>
        </SheetHeader>

        {authenticated && fullName && email ? (
          <>
            <ProfileSummary
              fullName={fullName}
              email={email}
              profileImage={profileImage}
              lastLoginAt={lastLoginAt}
              logoutLoading={logoutLoading}
              onProfile={handleProfile}
              onLogout={handleLogout}
            />

            <Separator className="my-4" />
          </>
        ) : (
          <>
            <div className="space-y-4 px-2 text-center">
              <div className="space-y-2">
                <div className="flex justify-center">
                  <div className="rounded-full bg-accent-purple/10 p-2">
                    <Compass className="h-5 w-5 text-accent-purple" />
                  </div>
                </div>

                <h1 className="text-xl font-bold tracking-tight">
                  Welcome to ExpoCon
                </h1>

                <p className="text-xs leading-5 text-muted-foreground">
                  Discover exhibitions, conferences, venues, organizers and
                  suppliers across India.
                </p>
              </div>

              <Link href={ROUTES.auth.login} className="block">
                <Button className="w-full bg-accent-purple text-sm text-white hover:bg-accent-purple-hover">
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </Button>
              </Link>
            </div>

            <Separator className="my-4" />
          </>
        )}

        {authenticated && role && (
          <div className="flex-1 overflow-y-auto custom-scroll pb-6 pr-2">
            <RoleNavigation role={role} onNavigate={() => setOpen(false)} />
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
