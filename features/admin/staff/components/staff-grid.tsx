'use client'

import type { Staff } from '../types/staff.types'
import { StaffCard } from './staff-card'

interface StaffGridProps {
  staff: Staff[]
  deletingId?: string | null
  onDelete?: (staff: Staff) => void
}

export function StaffGrid({
  staff,
  deletingId = null,
  onDelete,
}: StaffGridProps) {
  if (staff.length === 0) {
    return null
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {staff.map((member) => (
        <StaffCard
          key={member.id}
          staff={member}
          isDeleting={deletingId === member.id}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
