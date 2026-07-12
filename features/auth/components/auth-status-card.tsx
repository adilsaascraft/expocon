'use client'

import Link from 'next/link'

import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Info,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

type Status = 'success' | 'error' | 'warning' | 'info'

interface ActionButton {
  label: string
  href?: string
  onClick?: () => void
  variant?: 'default' | 'outline' | 'secondary'
}

interface AuthStatusCardProps {
  status?: Status

  title: string

  description: string

  email?: string

  icon?: LucideIcon

  primaryAction?: ActionButton

  secondaryAction?: ActionButton
}

const STATUS_CONFIG: Record<
  Status,
  {
    icon: LucideIcon
    iconContainer: string
    iconColor: string
  }
> = {
  success: {
    icon: CheckCircle2,
    iconContainer: 'bg-green-500/10',
    iconColor: 'text-green-500',
  },

  error: {
    icon: AlertCircle,
    iconContainer: 'bg-destructive/10',
    iconColor: 'text-destructive',
  },

  warning: {
    icon: TriangleAlert,
    iconContainer: 'bg-yellow-500/10',
    iconColor: 'text-yellow-500',
  },

  info: {
    icon: Info,
    iconContainer: 'bg-blue-500/10',
    iconColor: 'text-blue-500',
  },
}

export function AuthStatusCard({
  status = 'success',
  title,
  description,
  email,
  icon,
  primaryAction,
  secondaryAction,
}: AuthStatusCardProps) {
  const config = STATUS_CONFIG[status]

  const Icon = icon ?? config.icon

  const renderButton = (action: ActionButton, primary = false) => {
    const className = primary
      ? 'h-10 w-full bg-accent-purple text-white transition-colors duration-200 hover:bg-accent-purple-hover'
      : 'h-10 w-full'

    if (action.href) {
      return (
        <Link href={action.href}>
          <Button
            variant={action.variant ?? (primary ? 'default' : 'outline')}
            className={className}
          >
            {action.label}
          </Button>
        </Link>
      )
    }

    return (
      <Button
        type="button"
        variant={action.variant ?? (primary ? 'default' : 'outline')}
        className={className}
        onClick={action.onClick}
      >
        {action.label}
      </Button>
    )
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
      }}
      className="mx-auto w-full max-w-md"
    >
      <div className="rounded-2xl border bg-dark p-8 shadow-xl">
        <div className="mb-6 flex justify-center">
          <div
            className={`flex h-20 w-20 items-center justify-center rounded-full ${config.iconContainer}`}
          >
            <Icon className={`h-10 w-10 ${config.iconColor}`} />
          </div>
        </div>

        <div className="space-y-3 text-center">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>

          {email && (
            <>
              <p className="text-sm text-muted-background">Email</p>

              <p className="break-all font-semibold text-background">{email}</p>
            </>
          )}

          <p className="text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>

        {(primaryAction || secondaryAction) && (
          <div className="mt-8 space-y-3">
            {primaryAction && renderButton(primaryAction, true)}

            {secondaryAction && renderButton(secondaryAction)}
          </div>
        )}
      </div>
    </motion.div>
  )
}
