'use client'

import type { ColumnDef } from '@tanstack/react-table'

import type { Contact } from '../types/contact.types'

import { ContactActions } from './contact-actions'
import { ContactStatusBadge } from './contact-status-badge'

const FALLBACK = '—'

interface ContactColumnsProps {
  onEdit: (contact: Contact) => void
}

export function ContactColumns({
  onEdit,
}: ContactColumnsProps): ColumnDef<Contact>[] {
  return [
    // Full Name
    {
      accessorKey: 'fullName',
      header: 'Full Name',
      cell: ({ row }) => (
        <p className="font-medium">{row.original.fullName || FALLBACK}</p>
      ),
    },

    // Email
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => row.original.email || FALLBACK,
    },

    // Mobile
    {
      accessorKey: 'mobile',
      header: 'Mobile',
      cell: ({ row }) => row.original.mobile || FALLBACK,
    },

    // Company
    {
      accessorKey: 'companyId.companyName',
      header: 'Company',
      cell: ({ row }) => row.original.companyId?.companyName ?? FALLBACK,
    },

    // Venue
    {
      accessorKey: 'venueId.venueName',
      header: 'Venue',
      cell: ({ row }) => row.original.venueId?.venueName ?? FALLBACK,
    },

    // Association
    {
      accessorKey: 'associationId.associationName',
      header: 'Association',
      cell: ({ row }) =>
        row.original.associationId?.associationName ?? FALLBACK,
    },

    // State
    {
      accessorKey: 'stateId.state',
      header: 'State',
      cell: ({ row }) => row.original.stateId?.state ?? FALLBACK,
    },

    // Status
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <ContactStatusBadge status={row.original.status ?? 'pending'} />
      ),
    },

    // Created By
    {
      id: 'createdBy',
      header: 'Created By',
      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{row.original.createdBy?.fullName ?? FALLBACK}</p>

          <p className="text-background/50">
            {row.original.createdBy?.role ?? FALLBACK}
          </p>
        </div>
      ),
    },

    // Actions
    {
      id: 'actions',
      header: '',
      enableSorting: false,
      cell: ({ row }) => (
        <ContactActions contact={row.original} onEdit={onEdit} />
      ),
    },
  ]
}
