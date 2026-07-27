'use client'

import { Badge } from '@/components/ui/badge'

import {
  AdvertisementStatus,
  type AdvertisementStatus as AdvertisementStatusType,
} from '../types/advertisement.types'

interface AdvertisementStatusBadgeProps {
  status: AdvertisementStatusType
}

export function AdvertisementStatusBadge({
  status,
}: AdvertisementStatusBadgeProps) {
  switch (status) {
    case AdvertisementStatus.APPROVED:
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          Approved
        </Badge>
      )

    case AdvertisementStatus.REJECTED:
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          Rejected
        </Badge>
      )

    case AdvertisementStatus.PENDING:
    default:
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
          Pending
        </Badge>
      )
  }
}
