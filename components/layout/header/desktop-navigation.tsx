'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { ROUTES } from '@/config/route'
import { cn } from '@/lib/utils'

interface NavigationItem {
  label: string
  href: string
}

const PUBLIC_NAVIGATION: NavigationItem[] = [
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

export function DesktopNavigation() {
  const pathname = usePathname()

  return (
    <nav
      className="hidden items-center gap-8 lg:flex"
      aria-label="Primary navigation"
    >
      {PUBLIC_NAVIGATION.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`)

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'relative text-md font-bold text-muted-background transition-colors duration-200 hover:text-accent-purple',
              active && 'text-foreground',
            )}
          >
            {item.label}

            <span
              className={cn(
                'absolute -bottom-2 left-0 h-0.5 w-full origin-left rounded-full bg-accent-purple transition-transform duration-200',
                active ? 'scale-x-100' : 'scale-x-0',
              )}
            />
          </Link>
        )
      })}
    </nav>
  )
}
