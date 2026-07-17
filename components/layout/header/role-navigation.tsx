'use client'

import Link from 'next/link'

import { usePathname } from 'next/navigation'
import {
  Building2,
  CalendarRange,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react'

import { ROUTES } from '@/config/route'
import { cn } from '@/lib/utils'

import type { UserRole } from '@/features/auth/types/auth.types'

interface RoleNavigationProps {
  role: UserRole
  onNavigate?: () => void
}

interface NavigationItem {
  label: string
  href: string
  icon: React.ComponentType<{
    className?: string
  }>
}

const ROLE_NAVIGATION: Record<UserRole, NavigationItem[]> = {
  user: [
    {
      label: 'Dashboard',
      href: ROUTES.dashboard.user,
      icon: LayoutDashboard,
    },
  ],

  staff: [
    {
      label: 'Dashboard',
      href: ROUTES.staff.dashboard,
      icon: LayoutDashboard,
    },
    {
      label: 'Conferences',
      href: ROUTES.staff.conferences,
      icon: CalendarRange,
    },
    {
      label: 'Exhibitions',
      href: ROUTES.staff.exhibitions,
      icon: Building2,
    },
    {
      label: 'Venues',
      href: ROUTES.staff.venues,
      icon: Building2,
    },
    {
      label: 'Organizers',
      href: ROUTES.staff.organizers,
      icon: Users,
    },
    {
      label: 'Suppliers',
      href: ROUTES.staff.suppliers,
      icon: ShieldCheck,
    },
  ],

  partner: [
    {
      label: 'Dashboard',
      href: ROUTES.partner.dashboard,
      icon: LayoutDashboard,
    },
    {
      label: 'Profile',
      href: ROUTES.partner.profile,
      icon: Users,
    },
    {
      label: 'Conferences',
      href: ROUTES.partner.conferences,
      icon: CalendarRange,
    },
    {
      label: 'Exhibitions',
      href: ROUTES.partner.exhibitions,
      icon: Building2,
    },
  ],

  admin: [
    {
      label: 'Dashboard',
      href: ROUTES.admin.dashboard,
      icon: LayoutDashboard,
    },
    {
      label: 'Staff',
      href: ROUTES.admin.staff,
      icon: Users,
    },
    {
      label: 'Users',
      href: ROUTES.admin.users,
      icon: Users,
    },
    {
      label: 'Partners',
      href: ROUTES.admin.partners,
      icon: ShieldCheck,
    },
    {
      label: 'Conferences',
      href: ROUTES.admin.conferences,
      icon: CalendarRange,
    },
    {
      label: 'Exhibitions',
      href: ROUTES.admin.exhibitions,
      icon: Building2,
    },
    {
      label: 'Venues',
      href: ROUTES.admin.venues,
      icon: Building2,
    },
    {
      label: 'Organizers',
      href: ROUTES.admin.organizers,
      icon: Users,
    },
    {
      label: 'Suppliers',
      href: ROUTES.admin.suppliers,
      icon: ShieldCheck,
    },
    {
      label: 'Settings',
      href: ROUTES.admin.settings,
      icon: Settings,
    },
  ],
}

export function RoleNavigation({ role, onNavigate }: RoleNavigationProps) {
  const pathname = usePathname()

  const navigation = ROLE_NAVIGATION[role]

  return (
    <nav aria-label="Role navigation">
      <ul className="space-y-1">
        {navigation.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`)

          const Icon = item.icon

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active ? 'bg-accent-purple text-white' : 'hover:bg-muted',
                )}
              >
                <Icon className="h-4 w-4" />

                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
