'use client'

import Link from 'next/link'

import { ROUTES } from '@/config/route'
import { ROLE_NAVIGATION } from '@/constants/routes/role-based-navigation'
import { Button } from '@/components/ui/button'

import { useLogout } from '@/features/auth/hooks/use-logout'
import { useAuthStore } from '@/features/auth/store/auth.store'
import { DesktopProfile } from './desktop-profile'
import { Logo } from './logo'
import { MobileDrawer } from './mobile-drawer'


export function AppHeader() {
  const { user, isAuthenticated, isInitializing } = useAuthStore()

  const { mutate: logout, isPending: logoutLoading } = useLogout()

  if (isInitializing) {
    return (
      <header className="sticky top-0 z-50 border-b bg-primary-dark">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-50 bg-secondary-dark">
      <div className="container flex h-16 items-center justify-between gap-8">
        {/* ---------------------------------------------------------------- */}
        {/* Logo                                                             */}
        {/* ---------------------------------------------------------------- */}

        <Logo />

        {/* ---------------------------------------------------------------- */}
        {/* Right Section                                                    */}
        {/* ---------------------------------------------------------------- */}

        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="hidden lg:block">
              <DesktopProfile
                fullName={user.fullName}
                email={user.email}
                profileImage={user.profileImage}
                role={user.role}
                lastLoginAt={user.lastLoginAt}
                logoutLoading={logoutLoading}
                navigation={ROLE_NAVIGATION[user.role]}
                onLogout={() => logout()}
              />
            </div>
          ) : (
            <div className="hidden lg:block">
              <Link href={ROUTES.auth.login}>
                <Button className="h-10 bg-accent-purple text-white hover:bg-accent-purple-hover">
                  Sign In
                </Button>
              </Link>
            </div>
          )}

          {/* -------------------------------------------------------------- */}
          {/* Mobile Drawer                                                  */}
          {/* -------------------------------------------------------------- */}

          <MobileDrawer
            authenticated={isAuthenticated}
            fullName={user?.fullName}
            email={user?.email}
            profileImage={user?.profileImage}
            role={user?.role}
            lastLoginAt={user?.lastLoginAt}
            logoutLoading={logoutLoading}
            onLogout={() => logout()}
          />
        </div>
      </div>
    </header>
  )
}
