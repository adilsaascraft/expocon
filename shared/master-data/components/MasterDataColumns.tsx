'use client'

import type { Row, ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { Pencil, Trash2 } from 'lucide-react'

import { RowActionsDropdown } from '@/components/common/row-actions-dropdown'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

import type { MasterDataEntity } from '@/shared/master-data/types'

interface CreateMasterDataColumnsOptions<
  TEntity extends MasterDataEntity,
  TFieldKey extends keyof TEntity,
> {
  header: string
  accessorKey: TFieldKey
  onEdit(row: TEntity): void
  onDelete(row: TEntity): void
}

export function createMasterDataColumns<
  TEntity extends MasterDataEntity,
  TFieldKey extends keyof TEntity,
>({
  header,
  accessorKey,
  onEdit,
  onDelete,
}: CreateMasterDataColumnsOptions<TEntity, TFieldKey>): ColumnDef<TEntity>[] {
  return [
    {
      accessorKey,
      header,
      cell: ({ row }) => (
        <span className="font-bold text-md">
          {String(row.original[accessorKey])}
        </span>
      ),
    },
    {
      accessorKey: 'createdAt',
      header: 'Created At',
      cell: ({ row }) =>
        format(new Date(row.original.createdAt), 'dd MMM yyyy'),
    },
    {
      accessorKey: 'updatedAt',
      header: 'Updated At',
      cell: ({ row }) =>
        format(new Date(row.original.updatedAt), 'dd MMM yyyy'),
    },
    {
      id: 'actions',
      header: () => <div>Actions</div>,
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }: { row: Row<TEntity> }) => (
        <RowActionsDropdown>
          <DropdownMenuItem
            onClick={() => onEdit(row.original)}
            className="h-10 gap-2.5 text-[15px] font-medium cursor-pointer"
          >
            <Pencil className="size-4" />
            <span>Edit</span>
          </DropdownMenuItem>

          <DropdownMenuItem
            variant="destructive"
            onClick={() => onDelete(row.original)}
            className="h-10 gap-2.5 text-[15px] font-medium cursor-pointer"
          >
            <Trash2 className="size-4" />
            <span>Delete</span>
          </DropdownMenuItem>
        </RowActionsDropdown>
      ),
    },
  ]
}
