'use client'

import { ShieldCheck, Users } from 'lucide-react'

import { EmptyState } from '@/components/common/empty-state'
import { ErrorState } from '@/components/common/error-state'
import { StaffSkeleton } from '@/features/admin/staff/components/staff-skeleton'

import { InviteStaffDialog } from '@/features/admin/staff/components/invite-staff-dialog'
import { StaffGrid } from '@/features/admin/staff/components/staff-grid'
import { useStaffList } from '@/features/admin/staff/hooks/use-staff-list'
import { EntityPageHeader } from '@/components/common/entity-page-header'

export default function StaffPage() {
  const {
    data: staff = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useStaffList()

  if (isLoading) {
    return <StaffSkeleton />
  }

  if (isError) {
    return (
      <ErrorState title="Unable to load staff" description={error.message} />
    )
  }

  return (
    <div className="space-y-8">
      <EntityPageHeader
        icon={<ShieldCheck className="h-5 w-5 text-primary" />}
        title="Staff"
        description="Manage ExpoCon staff members."
        actions={<InviteStaffDialog />}
      />
      {staff?.length === 0 ? (
        <EmptyState
          icon={<Users />}
          title="No staff members yet"
          description="Invite your first staff member to help manage your organization's events."
        />
      ) : (
        <StaffGrid staff={staff} />
      )}
    </div>
  )
}
