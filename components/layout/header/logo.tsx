'use client'

import Link from 'next/link'

import { ROUTES } from '@/config/route'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string

  /**
   * Future support for compact header.
   */
  compact?: boolean
}

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link
      href={ROUTES.public.home}
      aria-label="ExpoCon Home"
      className={cn(
        'inline-flex items-center gap-2 transition-opacity hover:opacity-90',
        className,
      )}
    >
      <div className="flex flex-col pl-6">
        <span
          className={cn(
            'font-heading font-bold tracking-tight text-background',
            compact ? 'text-xl' : 'text-2xl',
          )}
        >
          Expo
          <span className="text-background">Con</span>
        </span>

        {!compact && (
          <span className="text-xs text-muted-foreground">
            Discover. Connect. Grow.
          </span>
        )}
      </div>
    </Link>
  )
}
