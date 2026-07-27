'use client'

import { Badge } from '@/components/ui/badge'

import {
  CompanyStatus,
  type CompanyStatus as CompanyStatusType,
} from '../types/company.types'

interface CompanyStatusBadgeProps {
  status: CompanyStatusType
}

export function CompanyStatusBadge({ status }: CompanyStatusBadgeProps) {
  switch (status) {
    case CompanyStatus.APPROVED:
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          Approved
        </Badge>
      )

    case CompanyStatus.REJECTED:
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          Rejected
        </Badge>
      )

    case CompanyStatus.PENDING:
    default:
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
          Pending
        </Badge>
      )
  }
}
