'use client'

import { motion } from 'framer-motion'
import {
  BadgeCheck,
  CalendarClock,
  Globe,
  Mail,
  Shield,
  ShieldCheck,
  User,
  UserCog,
} from 'lucide-react'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { fadeUp, hover } from '@/styles/animations'

import type { UserProfile } from '../types/profile.types'

interface AccountInformationCardProps {
  profile: UserProfile
}

interface InformationRowProps {
  label: string
  value: React.ReactNode
}

function InformationRow({
  label,
  value,
}: InformationRowProps) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
      <span className="text-sm font-medium text-muted-foreground">
        {label}
      </span>

      <div className="text-sm font-medium break-all text-right">
        {value}
      </div>
    </div>
  )
}

function formatDate(
  value: string | null,
) {
  if (!value) {
    return '—'
  }

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function RoleBadge({
  role,
}: {
  role: UserProfile['role']
}) {
  const roleClasses = {
    admin:
      'bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300',

    staff:
      'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',

    partner:
      'bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300',

    user:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${roleClasses[role]}`}
    >
      {role}
    </span>
  )
}

function StatusBadge({
  status,
}: {
  status: UserProfile['status']
}) {
  const statusClasses = {
    active:
      'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-300',

    pending:
      'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-300',

    blocked:
      'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-300',
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClasses[status]}`}
    >
      {status}
    </span>
  )
}

export function AccountInformationCard({
  profile,
}: AccountInformationCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={hover.card}
    >
      <Card className='bg-secondary-dark text-background'>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-background" />
            Account Information
          </CardTitle>

          <CardDescription>
            View your account information and current account status.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="divide-y">
            <InformationRow
              label="Username"
              value={
                <div className="inline-flex items-center gap-2">
                  <User className="size-4 text-muted-foreground" />
                  {profile.username ?? '—'}
                </div>
              }
            />

            <InformationRow
              label="Email Address"
              value={
                <div className="inline-flex items-center gap-2">
                  <Mail className="size-4 text-muted-foreground" />
                  {profile.email}
                </div>
              }
            />

            <InformationRow
              label="Role"
              value={
                <div className="inline-flex items-center gap-2">
                  <UserCog className="size-4 text-muted-foreground" />

                  <RoleBadge role={profile.role} />
                </div>
              }
            />

            <InformationRow
              label="Account Status"
              value={
                <div className="inline-flex items-center gap-2">
                  <Shield className="size-4 text-muted-foreground" />

                  <StatusBadge status={profile.status} />
                </div>
              }
            />

            <InformationRow
              label="Email Verified"
              value={
                <div className="inline-flex items-center gap-2">
                  <BadgeCheck
                    className={`size-4 ${
                      profile.isEmailVerified
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  />

                  <span
                    className={
                      profile.isEmailVerified
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }
                  >
                    {profile.isEmailVerified ? 'Verified' : 'Not Verified'}
                  </span>
                </div>
              }
            />

            <InformationRow
              label="Two-Factor Authentication"
              value={
                <span
                  className={
                    profile.isTwoFactorEnabled
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-muted-foreground'
                  }
                >
                  {profile.isTwoFactorEnabled ? 'Enabled' : 'Disabled'}
                </span>
              }
            />

            <InformationRow
              label="Preferred Language"
              value={
                <div className="inline-flex items-center gap-2">
                  <Globe className="size-4 text-muted-foreground" />

                  {profile.language || '—'}
                </div>
              }
            />

            <InformationRow
              label="Timezone"
              value={
                <div className="inline-flex items-center gap-2">
                  <Globe className="size-4 text-muted-foreground" />

                  {profile.timezone || '—'}
                </div>
              }
            />

            <InformationRow
              label="Last Login"
              value={
                <div className="inline-flex items-center gap-2">
                  <CalendarClock className="size-4 text-muted-foreground" />

                  {formatDate(profile.lastLoginAt)}
                </div>
              }
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}