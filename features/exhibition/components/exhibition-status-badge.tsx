'use client'

import { Badge } from '@/components/ui/badge'

import {
  ExhibitionStatus,
  type ExhibitionStatus as ExhibitionStatusType,
} from '../types/exhibition.types'

interface ExhibitionStatusBadgeProps {
  status: ExhibitionStatusType
}

export function ExhibitionStatusBadge({ status }: ExhibitionStatusBadgeProps) {
  switch (status) {
    case ExhibitionStatus.APPROVED:
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          Approved
        </Badge>
      )

    case ExhibitionStatus.REJECTED:
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          Rejected
        </Badge>
      )

    case ExhibitionStatus.PENDING:
    default:
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
          Pending
        </Badge>
      )
  }
}
