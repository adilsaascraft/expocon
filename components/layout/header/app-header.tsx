'use client'

import Link from 'next/link'

import { ROUTES } from '@/config/route'

import { Button } from '@/components/ui/button'

import { useLogout } from '@/features/auth/hooks/use-logout'
import { useAuthStore } from '@/features/auth/store/auth.store'

import { DesktopNavigation } from './desktop-navigation'
import { DesktopProfile } from './desktop-profile'
import { Logo } from './logo'
import { MobileDrawer } from './mobile-drawer'

const PUBLIC_NAVIGATION = [
  {
    label: 'Conferences',
    href: ROUTES.public.conferences,
  },
  {
    label: 'Exhibitions',
    href: ROUTES.public.exhibitions,
  },
  {
    label: 'Organizers',
    href: ROUTES.public.organizers,
  },
  {
    label: 'Venues',
    href: ROUTES.public.venues,
  },
  {
    label: 'Suppliers',
    href: ROUTES.public.suppliers,
  },
]

const ROLE_NAVIGATION = {
  user: [
    {
      label: 'Dashboard',
      href: ROUTES.dashboard.user,
    },
  ],

  staff: [
    {
      label: 'Dashboard',
      href: ROUTES.staff.dashboard,
    },
    {
      label: 'Conferences',
      href: ROUTES.staff.conferences,
    },
    {
      label: 'Exhibitions',
      href: ROUTES.staff.exhibitions,
    },
    {
      label: 'Venues',
      href: ROUTES.staff.venues,
    },
    {
      label: 'Organizers',
      href: ROUTES.staff.organizers,
    },
    {
      label: 'Suppliers',
      href: ROUTES.staff.suppliers,
    },
  ],

  partner: [
    {
      label: 'Dashboard',
      href: ROUTES.partner.dashboard,
    },
    {
      label: 'Profile',
      href: ROUTES.partner.profile,
    },
    {
      label: 'Conferences',
      href: ROUTES.partner.conferences,
    },
    {
      label: 'Exhibitions',
      href: ROUTES.partner.exhibitions,
    },
  ],

  admin: [
    {
      label: 'Dashboard',
      href: ROUTES.admin.dashboard,
    },
    {
      label: 'Staff',
      href: ROUTES.admin.staff,
    },
    {
      label: 'Users',
      href: ROUTES.admin.users,
    },
    {
      label: 'Partners',
      href: ROUTES.admin.partners,
    },
    {
      label: 'Conferences',
      href: ROUTES.admin.conferences,
    },
    {
      label: 'Exhibitions',
      href: ROUTES.admin.exhibitions,
    },
    {
      label: 'Venues',
      href: ROUTES.admin.venues,
    },
    {
      label: 'Organizers',
      href: ROUTES.admin.organizers,
    },
    {
      label: 'Suppliers',
      href: ROUTES.admin.suppliers,
    },
    {
      label: 'Settings',
      href: ROUTES.admin.settings,
    },
  ],
}

export function AppHeader() {
  const { user, isAuthenticated, isInitializing } = useAuthStore()

  const { mutate: logout } = useLogout()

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
        {/* Desktop Navigation                                               */}
        {/* ---------------------------------------------------------------- */}

        <div className="hidden flex-1 justify-center lg:flex">
          <DesktopNavigation />
        </div>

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
            navigation={PUBLIC_NAVIGATION}
            onLogout={() => logout()}
          />
        </div>
      </div>
    </header>
  )
}
