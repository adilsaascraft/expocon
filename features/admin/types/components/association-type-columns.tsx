'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { Pencil, Trash2 } from 'lucide-react'

import { RowActionsDropdown } from '@/components/common/row-actions-dropdown'
import { RowActionItem } from '@/components/common/row-action-item'

import { formatDate } from '@/lib/utils/format'

import type { AssociationType } from '../types/association-type.types'

interface AssociationTypeColumnsProps {
  onEdit: (associationType: AssociationType) => void
  onDelete: (associationType: AssociationType) => void
}

export function getAssociationTypeColumns({
  onEdit,
  onDelete,
}: AssociationTypeColumnsProps): ColumnDef<AssociationType>[] {
  return [
    {
      accessorKey: 'associationTypeName',

      header: 'Association Type',
    },

    {
      accessorKey: 'createdAt',

      header: 'Created',

      cell: ({ row }) => formatDate(row.original.createdAt),
    },

    {
      accessorKey: 'updatedAt',

      header: 'Updated',

      cell: ({ row }) => formatDate(row.original.updatedAt),
    },

    {
      id: 'actions',

      header: () => <div className="text-right">Actions</div>,

      enableSorting: false,

      enableHiding: false,

      cell: ({ row }) => (
        <div className="flex justify-end">
          <RowActionsDropdown>
            <RowActionItem
              icon={<Pencil className="h-4 w-4" />}
              onClick={() => onEdit(row.original)}
            >
              Edit
            </RowActionItem>

            <RowActionItem
              destructive
              icon={<Trash2 className="h-4 w-4" />}
              onClick={() => onDelete(row.original)}
            >
              Delete
            </RowActionItem>
          </RowActionsDropdown>
        </div>
      ),
    },
  ]
}
