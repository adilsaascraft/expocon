'use client'

import { Users } from 'lucide-react'

import { DataTable } from '@/components/common/data-table/data-table'
import EntitySkeleton from '@/components/common/entity-skeleton'

import { useUsers } from '@/features/admin/users/hooks/use-users'
import { userColumns } from '@/features/admin/users/components/user-columns'
import { EntityPageHeader } from '@/components/common/entity-page-header'

/**
 * -----------------------------------------------------------------------------
 * Admin Users Page
 * -----------------------------------------------------------------------------
 */

export default function UsersPage() {
  const { data: users = [], isPending, isError, error } = useUsers()

  if (isPending) {
    return <EntitySkeleton title="Users" />
  }

  if (isError) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-destructive/20 bg-destructive/5 p-6 text-center">
        <div className="space-y-2">
          <p className="text-lg font-semibold text-destructive">
            Failed to load users
          </p>

          <p className="text-sm text-muted-foreground">
            {error instanceof Error ? error.message : 'Something went wrong.'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <EntityPageHeader
        icon={<Users className="h-5 w-5 text-primary" />}
        title="Users"
        description="View and manage all registered users."
      />

      {/* Table */}
      <DataTable columns={userColumns} data={users} />
    </div>
  )
}
