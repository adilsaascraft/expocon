'use client'

import { motion } from 'framer-motion'
import {
  BadgeCheck,
  CircleDashed,
  Clock3,
  Mail,
  Phone,
  Trash2,
  UserRound,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ProfileAvatar } from '@/components/layout/header/profile-avatar'

import { fadeUp, hover, tap } from '@/styles/animations'

import type { Staff } from '../types/staff.types'
import { StaffStatusBadge } from './staff-status-badge'

interface StaffCardProps {
  staff: Staff
  isDeleting?: boolean
  onDelete?: (staff: Staff) => void
}

export function StaffCard({
  staff,
  isDeleting = false,
  onDelete,
}: StaffCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      whileHover={hover.card}
    >
      <Card className="bg-secondary-dark text-background shadow-sm">
        <CardContent className="space-y-5 p-6">
          {/* Header */}
          <div className="flex items-start gap-4">
            <ProfileAvatar
              src={undefined}
              alt={staff.fullName}
              className="h-14 w-14"
            />

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <UserRound className="h-4 w-4 text-background" />

                <h3 className="truncate text-base font-semibold">
                  {staff.fullName}
                </h3>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">Staff Member</p>

              <div className="mt-3 flex items-center gap-2">
                {staff.status === 'active' ? (
                  <BadgeCheck className="h-4 w-4 text-green-500" />
                ) : (
                  <CircleDashed className="h-4 w-4 text-amber-500" />
                )}

                <StaffStatusBadge status={staff.status} />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4 shrink-0" />

              <a
                href={`mailto:${staff.email}`}
                className="
                  truncate
                  transition-colors
                  hover:text-background
                  hover:underline
                "
              >
                {staff.email}
              </a>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4 shrink-0" />

              <a
                href={`tel:${staff.mobile}`}
                className="
                  transition-colors
                  hover:text-background
                  hover:underline
                "
              >
                {staff.mobile}
              </a>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end border-t pt-4">
            <motion.div whileHover={hover.button} whileTap={tap.button}>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                disabled={isDeleting}
                onClick={() => onDelete?.(staff)}
              >
                <Trash2 className="mr-2 h-4 w-4" />

                {isDeleting ? 'Deleting...' : 'Delete'}
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
