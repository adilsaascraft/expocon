'use client'

import { Badge } from '@/components/ui/badge'

import {
  VenueStatus,
  type VenueStatus as VenueStatusType,
} from '../types/venue.types'

interface VenueStatusBadgeProps {
  status: VenueStatusType
}

export function VenueStatusBadge({ status }: VenueStatusBadgeProps) {
  switch (status) {
    case VenueStatus.APPROVED:
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          Approved
        </Badge>
      )

    case VenueStatus.REJECTED:
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          Rejected
        </Badge>
      )

    case VenueStatus.PENDING:
    default:
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
          Pending
        </Badge>
      )
  }
}
