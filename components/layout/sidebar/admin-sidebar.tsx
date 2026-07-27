'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'

import { Search } from 'lucide-react'

import { Input } from '@/components/ui/input'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

import { cn } from '@/lib/utils'

import sideTabs from '@/components/layout/sidebar/admin-sections'

export default function AdminSidebar() {
  const pathname = usePathname()

  /* -------------------------------------------------------------------------- */
  /* State                                                                      */
  /* -------------------------------------------------------------------------- */

  const [search, setSearch] = useState('')

 

  /* -------------------------------------------------------------------------- */
  /* Current Route                                                              */
  /* -------------------------------------------------------------------------- */

  const pathParts = pathname.split('/').filter(Boolean)

  const currentBaseRoute = pathParts.slice(0, 2).join('/')

  const currentSubRoute = pathParts[2] ?? ''

  /* -------------------------------------------------------------------------- */
  /* Search Filter                                                              */
  /* -------------------------------------------------------------------------- */

  const filteredTabs = useMemo(() => {
    if (!search.trim()) {
      return sideTabs
    }

    const keyword = search.toLowerCase()

    return sideTabs
      .map((tab) => {
        const parentMatch = tab.name.toLowerCase().includes(keyword)

        const subtabs = tab.subtabs.filter((subtab) =>
          subtab.name.toLowerCase().includes(keyword),
        )

        if (parentMatch) {
          return tab
        }

        return {
          ...tab,
          subtabs,
        }
      })
      .filter(
        (tab) =>
          tab.name.toLowerCase().includes(keyword) || tab.subtabs.length > 0,
      )
  }, [search])

  /* -------------------------------------------------------------------------- */
  /* Split                                                                      */
  /* -------------------------------------------------------------------------- */

  const simpleTabs = filteredTabs.filter((tab) => tab.subtabs.length === 0)

  const accordionTabs = filteredTabs.filter((tab) => tab.subtabs.length > 0)

 

const defaultAccordion = useMemo(() => {
  if (search.trim()) {
    const matched = accordionTabs.find((tab) => {
      const keyword = search.toLowerCase()

      return (
        tab.name.toLowerCase().includes(keyword) ||
        tab.subtabs.some((subtab) =>
          subtab.name.toLowerCase().includes(keyword),
        )
      )
    })

    return matched ? [matched.name] : []
  }

  const active = sideTabs.find((tab) => tab.baseUrl === currentBaseRoute)

  return active ? [active.name] : []
}, [search, accordionTabs, currentBaseRoute])

  /* -------------------------------------------------------------------------- */
  /* Shared Classes                                                             */
  /* -------------------------------------------------------------------------- */

  const navItemClass = `
    flex
    h-11
    items-center
    rounded-lg
    px-3
    transition-all
    duration-200
  `

  const activeClass = `
    bg-background
    text-foreground
    shadow-sm
  `

  const inactiveClass = `
    text-muted-foreground
    hover:bg-muted/60
    hover:text-background
  `

  const iconClass = `
    h-5
    w-5
    shrink-0
  `

  return (
    <aside
      className="
        h-screen
        w-64
        shrink-0
        overflow-y-auto
        bg-secondary-dark
        custom-scroll
      "
    >
      <div className="p-4 pb-20">
        {/* ------------------------------------------------------------------ */}
        {/* Header */}
        {/* ------------------------------------------------------------------ */}

        <h2 className="mb-5 text-lg font-semibold tracking-tight">
          Admin Panel
        </h2>

        {/* ------------------------------------------------------------------ */}
        {/* Search */}
        {/* ------------------------------------------------------------------ */}

        <div className="relative mb-5">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu..."
            className="h-10 pl-9"
          />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Navigation */}
        {/* ------------------------------------------------------------------ */}

        <nav className="space-y-1">
          {/* ================================================================ */}
          {/* Simple Tabs */}
          {/* ================================================================ */}

          {simpleTabs.map((tab) => {
            const href = tab.baseUrl ? `/${tab.baseUrl}` : '/'

            const active = tab.baseUrl
              ? currentBaseRoute === tab.baseUrl
              : pathname === '/'

            return (
              <Link
                key={tab.name}
                href={href}
                className={cn(
                  navItemClass,
                  active ? activeClass : inactiveClass,
                )}
              >
                <tab.icon className={cn(iconClass, 'mr-3')} />

                <span className="truncate font-medium">{tab.name}</span>
              </Link>
            )
          })}

          {/* ================================================================ */}
          {/* Accordion */}
          {/* ================================================================ */}

          <Accordion
            key={`${pathname}-${search}`}
            defaultValue={defaultAccordion}
            multiple={false}
          >
            {accordionTabs.map((tab) => {
              const parentActive = currentBaseRoute === tab.baseUrl

              return (
                <AccordionItem
                  key={tab.name}
                  value={tab.name}
                  className="border-none"
                >
                  <AccordionTrigger
                    className={cn(
                      navItemClass,
                      parentActive ? activeClass : inactiveClass,
                      'items-center py-0 hover:no-underline',
                    )}
                  >
                    <tab.icon className={cn(iconClass, 'mr-3')} />

                    <span className="flex-1 truncate text-left font-medium">
                      {tab.name}
                    </span>
                  </AccordionTrigger>

                  <AccordionContent className="pb-0 pt-1">
                    <div className="ml-[22px] space-y-1 border-l pl-5">
                      {tab.subtabs.map((subtab) => {
                        const slug = subtab.name
                          .toLowerCase()
                          .replace(/\s+/g, '-')

                        const href = `/${tab.baseUrl}/${slug}`

                        const active =
                          currentBaseRoute === tab.baseUrl &&
                          currentSubRoute === slug

                        return (
                          <Tooltip>
                            <TooltipTrigger
                              render={
                                <Link
                                  key={subtab.name}
                                  href={href}
                                  className={cn(
                                    `
            flex
            h-10
            items-center
            rounded-lg
            px-3
            text-sm
            transition-all
            duration-200
          `,
                                    active ? activeClass : inactiveClass,
                                  )}
                                >
                                  <subtab.icon className="mr-3 h-4 w-4 shrink-0" />

                                  <span className="truncate">
                                    {subtab.name}
                                  </span>
                                </Link>
                              }
                            />

                            <TooltipContent side="right">
                              {subtab.name}
                            </TooltipContent>
                          </Tooltip>
                        )
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </nav>
      </div>
    </aside>
  )
}