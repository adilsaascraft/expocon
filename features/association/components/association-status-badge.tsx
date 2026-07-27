'use client'

import { Badge } from '@/components/ui/badge'

import {
  AssociationStatus,
  type AssociationStatus as AssociationStatusType,
} from '../types/association.types'

interface AssociationStatusBadgeProps {
  status: AssociationStatusType
}

export function AssociationStatusBadge({
  status,
}: AssociationStatusBadgeProps) {
  switch (status) {
    case AssociationStatus.APPROVED:
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          Approved
        </Badge>
      )

    case AssociationStatus.REJECTED:
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          Rejected
        </Badge>
      )

    case AssociationStatus.PENDING:
    default:
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
          Pending
        </Badge>
      )
  }
}
