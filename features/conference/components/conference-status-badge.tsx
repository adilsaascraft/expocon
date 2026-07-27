'use client'

import { Badge } from '@/components/ui/badge'

import {
  ConferenceStatus,
  type ConferenceStatus as ConferenceStatusType,
} from '../types/conference.types'

interface ConferenceStatusBadgeProps {
  status: ConferenceStatusType
}

export function ConferenceStatusBadge({
  status,
}: ConferenceStatusBadgeProps) {
  switch (status) {
    case ConferenceStatus.APPROVED:
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          Approved
        </Badge>
      )

    case ConferenceStatus.REJECTED:
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          Rejected
        </Badge>
      )

    case ConferenceStatus.PENDING:
    default:
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
          Pending
        </Badge>
      )
  }
}