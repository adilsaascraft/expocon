'use client'

import type { ColumnDef } from '@tanstack/react-table'

import type { Association } from '../types/association.types'
import { AssociationActions } from './association-actions'
import { AssociationStatusBadge } from './association-status-badge'

const FALLBACK = '—'

interface AssociationColumnsProps {
  onEdit: (association: Association) => void
}

export function AssociationColumns({
  onEdit,
}: AssociationColumnsProps): ColumnDef<Association>[] {
  return [
    // Association
    {
      accessorKey: 'associationName',
      header: 'Association',
      cell: ({ row }) => (
        <p className="font-medium">
          {row.original.associationName || FALLBACK}
        </p>
      ),
    },

    // Association Type
    {
      accessorKey: 'associationTypeId.associationTypeName',
      header: 'Association Type',
      cell: ({ row }) =>
        row.original.associationTypeId?.associationTypeName || FALLBACK,
    },

    // Location
    {
      id: 'location',
      header: 'Location',
      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{row.original.stateId?.state || FALLBACK}</p>
          <p>{row.original.city || FALLBACK}</p>
        </div>
      ),
    },

    // Address
    {
      accessorKey: 'address',
      header: 'Address',
      cell: ({ row }) => row.original.address || FALLBACK,
    },

    // Website
    {
      accessorKey: 'website',
      header: 'Website',
      cell: ({ row }) =>
        row.original.website ? (
          <a
            href={row.original.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-background underline"
          >
            Visit
          </a>
        ) : (
          FALLBACK
        ),
    },

    // Status
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <AssociationStatusBadge status={row.original.status || 'pending'} />
      ),
    },

    // Created By
    {
      id: 'createdBy',
      header: 'Created By',
      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{row.original.createdBy?.fullName || FALLBACK}</p>
          <p className="text-background/50">
            {row.original.createdBy?.role || FALLBACK}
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
        <AssociationActions association={row.original} onEdit={onEdit} />
      ),
    },
  ]
}
