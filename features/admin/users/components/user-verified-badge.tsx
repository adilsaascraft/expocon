'use client'

import { Badge } from '@/components/ui/badge'

interface UserVerifiedBadgeProps {
  verified: boolean
}

export function UserVerifiedBadge({ verified }: UserVerifiedBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={
        verified
          ? 'border-green-200 bg-green-100 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300'
          : 'border-red-200 bg-red-100 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300'
      }
    >
      {verified ? 'Verified' : 'Unverified'}
    </Badge>
  )
}
