'use client'

import Link from 'next/link'

import { Menu, LogIn, LogOut } from 'lucide-react'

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

interface NavigationItem {
  label: string
  href: string
}

interface MobileDrawerProps {
  authenticated: boolean

  fullName?: string
  email?: string
  profileImage?: string | null
  role?: UserRole

  navigation: NavigationItem[]

  onLogout: () => void
}

export function MobileDrawer({
  authenticated,
  fullName,
  email,
  profileImage,
  role,
  navigation,
  onLogout,
}: MobileDrawerProps) {
  return (
    <Sheet>
      <SheetTrigger>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="flex w-80 flex-col">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        {/* -------------------------------------------------------------- */}
        {/* Authentication                                                 */}
        {/* -------------------------------------------------------------- */}

        {authenticated && fullName && email ? (
          <>
            <ProfileSummary
              fullName={fullName}
              email={email}
              profileImage={profileImage}
              role={role}
              className="py-6"
            />

            <Separator />
          </>
        ) : (
          <>
            <Link href={ROUTES.auth.login}>
              <Button className="w-full bg-accent-purple text-white hover:bg-accent-purple-hover">
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </Button>
            </Link>

            <Separator className="my-6" />
          </>
        )}

        {/* -------------------------------------------------------------- */}
        {/* Public Navigation                                              */}
        {/* -------------------------------------------------------------- */}

        <nav className="space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* -------------------------------------------------------------- */}
        {/* Role Navigation                                                */}
        {/* -------------------------------------------------------------- */}

        {authenticated && role && (
          <>
            <Separator className="my-6" />

            <RoleNavigation role={role} />
          </>
        )}

        {/* -------------------------------------------------------------- */}
        {/* Logout                                                         */}
        {/* -------------------------------------------------------------- */}

        {authenticated && (
          <>
            <Separator className="my-6" />

            <Button
              type="button"
              variant="ghost"
              className="justify-start text-destructive hover:text-destructive"
              onClick={onLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
