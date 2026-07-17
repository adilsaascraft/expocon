'use client'

import { CheckCircle2, Clock3, XCircle } from 'lucide-react'

import { cn } from '@/lib/utils/cn'

import type { StaffStatus } from '../types/staff.types'

interface StaffStatusBadgeProps {
  status: StaffStatus | 'inactive'
  className?: string
}

const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    icon: Clock3,
    className:
      'bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20',
  },
  active: {
    label: 'Active',
    icon: CheckCircle2,
    className:
      'bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20',
  },
  inactive: {
    label: 'Inactive',
    icon: XCircle,
    className: 'bg-muted text-muted-foreground border border-border',
  },
} as const

export function StaffStatusBadge({ status, className }: StaffStatusBadgeProps) {
  const config = STATUS_CONFIG[status]
  const Icon = config.icon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        config.className,
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </span>
  )
}
