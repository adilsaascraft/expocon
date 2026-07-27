'use client'

import { Badge } from '@/components/ui/badge'

import {
  ContactStatus,
  type ContactStatus as ContactStatusType,
} from '../types/contact.types'

interface ContactStatusBadgeProps {
  status: ContactStatusType
}

export function ContactStatusBadge({ status }: ContactStatusBadgeProps) {
  switch (status) {
    case ContactStatus.APPROVED:
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          Approved
        </Badge>
      )

    case ContactStatus.REJECTED:
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          Rejected
        </Badge>
      )

    case ContactStatus.PENDING:
    default:
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
          Pending
        </Badge>
      )
  }
}
