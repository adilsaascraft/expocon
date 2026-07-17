'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown } from 'lucide-react'

import { Button } from '@/components/ui/button'

import type { User } from '../types/user.types'
import { UserStatusBadge } from './user-status-badge'
import { UserVerifiedBadge } from './user-verified-badge'

function formatDate(date: string | null) {
  if (!date) return '-'

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date))
}

export const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: 'fullName',

    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
      >
        Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },

  {
    accessorKey: 'username',

    header: 'Username',
  },

  {
    accessorKey: 'email',

    header: 'Email',
  },

  {
    accessorKey: 'mobile',

    header: 'Mobile',

    cell: ({ row }) => row.original.mobile ?? '-',
  },

  {
    accessorKey: 'status',

    header: 'Status',

    cell: ({ row }) => <UserStatusBadge status={row.original.status} />,
  },

  {
    accessorKey: 'isEmailVerified',

    header: 'Verified',

    cell: ({ row }) => (
      <UserVerifiedBadge verified={row.original.isEmailVerified} />
    ),
  },

  {
    accessorKey: 'loginCount',

    header: 'Logins',
  },

  {
    accessorKey: 'lastLoginAt',

    header: 'Last Login',

    cell: ({ row }) => formatDate(row.original.lastLoginAt),
  },

  {
    accessorKey: 'createdAt',

    header: 'Joined',

    cell: ({ row }) => formatDate(row.original.createdAt),
  },
]
