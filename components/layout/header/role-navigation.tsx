'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'
import { ROLE_NAVIGATION } from '@/constants/routes/role-based-navigation'


import type { UserRole } from '@/features/auth/types/auth.types'

interface RoleNavigationProps {
  role: UserRole
  onNavigate?: () => void
}


export function RoleNavigation({ role, onNavigate }: RoleNavigationProps) {
  const pathname = usePathname()

  const navigation = ROLE_NAVIGATION[role]

  // Automatically open the section containing the active page
  const defaultOpen = navigation
    .filter((group) =>
      group.items.some(
        (item) =>
          pathname === item.href || pathname.startsWith(`${item.href}/`),
      ),
    )
    .map((group) => group.title)

  return (
    <nav aria-label="Role navigation" className="pb-4">
      <Accordion defaultValue={defaultOpen} className="w-full space-y-3">
        {navigation.map((group) => (
          <AccordionItem
            key={group.title}
            value={group.title}
            className="border-none"
          >
            <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-muted hover:no-underline">
              <span className="flex items-center gap-3">
                <group.icon className="h-4 w-4 text-muted-foreground" />
                {group.title}
              </span>
            </AccordionTrigger>

            <AccordionContent className="pb-3">
              <ul className="space-y-1 pl-2">
                {group.items.map((item) => {
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`)

                  const Icon = item.icon

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className={cn(
                          'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all',
                          active
                            ? 'bg-accent-purple text-white shadow-sm'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />

                        <span>{item.label}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </nav>
  )
}