'use client'

import Link from 'next/link'
import { useMemo, useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

import { Search } from 'lucide-react'

import { Input } from '@/components/ui/input'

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

  const [search, setSearch] = useState('')
  const [expandedAccordion, setExpandedAccordion] = useState('')

  // -----------------------------------
  // Current Route
  // -----------------------------------

  const pathParts = pathname.split('/').filter(Boolean)

  const currentBaseRoute = pathParts.slice(0, 2).join('/') // admin/staff
  const currentSubRoute = pathParts[2] || '' // add-staff

  // -----------------------------------
  // Filter Tabs By Search
  // -----------------------------------

  const filteredTabs = useMemo(() => {
    if (!search.trim()) {
      return sideTabs
    }

    const keyword = search.toLowerCase()

    return sideTabs
      .map((tab) => {
        const matchedMainTab = tab.name.toLowerCase().includes(keyword)

        const matchedSubtabs = tab.subtabs.filter((subtab) =>
          subtab.name.toLowerCase().includes(keyword),
        )

        if (matchedMainTab) {
          return tab
        }

        return {
          ...tab,
          subtabs: matchedSubtabs,
        }
      })
      .filter(
        (tab) =>
          tab.name.toLowerCase().includes(keyword) || tab.subtabs.length > 0,
      )
  }, [search])

  // -----------------------------------
  // Separate Tabs
  // -----------------------------------

  const simpleTabs = filteredTabs.filter((tab) => tab.subtabs.length === 0)

  const accordionTabs = filteredTabs.filter((tab) => tab.subtabs.length > 0)

  // -----------------------------------
  // Auto Expand Search Result
  // -----------------------------------

  useEffect(() => {
    if (!search.trim()) {
      setExpandedAccordion('')
      return
    }

    const matched = accordionTabs.find((tab) => {
      const mainMatch = tab.name.toLowerCase().includes(search.toLowerCase())

      const childMatch = tab.subtabs.some((sub) =>
        sub.name.toLowerCase().includes(search.toLowerCase()),
      )

      return mainMatch || childMatch
    })

    if (matched) {
      setExpandedAccordion(matched.name)
    }
  }, [search, accordionTabs])

  return (
    <aside
      className="
        w-[240px]
        h-screen
        bg-secondary-dark
        overflow-y-auto
        scrollbar-thin
        scrollbar-thumb-muted
        scrollbar-track-transparent
        custom-scrollbar
      "
    >
      <div className="p-3 mb-20">
        {/* Heading */}

        <h2 className="mb-4 text-lg font-semibold">Admin Panel</h2>

        {/* Search */}

        <div className="relative mb-4">
          <Search
            className="
              absolute
              left-3
              top-1/2
              h-4
              w-4
              -translate-y-1/2
              text-muted-foreground
            "
          />

          <Input
            placeholder="Search menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              h-9
              pl-9
            "
          />
        </div>

        {/* Simple Tabs */}

        <div className="mb-1 space-y-1">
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
                  `
                    flex
                    items-center
                    gap-1
                    rounded-md
                    px-1
                    py-1
                    transition
                    `,
                  active
                    ? `
                      bg-background
                      text-foreground
                      `
                    : `
                      hover:bg-muted
                      text-muted-foreground
                      `,
                )}
              >
                <tab.icon className="h-5 w-5" />

                <span className="font-medium">{tab.name}</span>
              </Link>
            )
          })}
        </div>

        {/* Accordion Tabs */}

        <Accordion
          value={search.trim() ? [expandedAccordion] : undefined}
          defaultValue={
            accordionTabs.find((tab) => tab.baseUrl === currentBaseRoute)
              ? [
                  accordionTabs.find((tab) => tab.baseUrl === currentBaseRoute)
                    ?.name!,
                ]
              : undefined
          }
          onValueChange={(value: any) => {
            if (!search.trim()) {
              const v = Array.isArray(value) ? (value[0] ?? '') : (value ?? '')
              setExpandedAccordion(v)
            }
          }}
          className="space-y-1"
        >
          {accordionTabs.map((tab) => (
            <AccordionItem
              key={tab.name}
              value={tab.name}
              className="
                  rounded-md
                  px-2
                  not-last:border-none
                "
            >
              <AccordionTrigger
                className="
                    py-2
                    hover:no-underline
                  "
              >
                <div
                  className={cn(
                    `
                      flex
                      items-center
                      gap-3
                      rounded-md
                      px-2
                      py-2
                      w-full
                      `,
                    currentBaseRoute === tab.baseUrl
                      ? `
                        bg-background
                        text-foreground
                        `
                      : `
                        text-muted-foreground
                        hover:bg-muted
                        `,
                  )}
                >
                  <tab.icon className="h-5 w-5" />

                  <span className="font-medium">{tab.name}</span>
                </div>
              </AccordionTrigger>

              <AccordionContent>
                <div
                  className="
                    ml-6
                    border-l
                    pl-3
                    space-y-1
                    pb-2
                    "
                >
                  {tab.subtabs.map((subtab) => {
                    const slug = subtab.name.toLowerCase().replace(/\s+/g, '-')

                    const href = `/${tab.baseUrl}/${slug}`

                    const active =
                      currentBaseRoute === tab.baseUrl &&
                      currentSubRoute === slug

                    return (
                      <Link
                        key={subtab.name}
                        href={href}
                        className={cn(
                          `
                              relative
                              flex
                              items-center
                              gap-2
                              rounded-md
                              px-3
                              py-2
                              text-sm
                              transition
                              `,
                          active
                            ? `
                                bg-background
                                text-foreground
                                font-medium
                                `
                            : `
                                text-muted-foreground
                                hover:bg-muted
                                `,
                        )}
                      >
                        <subtab.icon className="h-4 w-4" />

                        <span>{subtab.name}</span>
                      </Link>
                    )
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </aside>
  )
}
