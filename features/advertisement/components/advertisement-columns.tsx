'use client'

import type { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

import type { Advertisement } from '../types/advertisement.types'

import { AdvertisementActions } from './advertisement-actions'
import { AdvertisementStatusBadge } from './advertisement-status-badge'

const FALLBACK = '—'
const FALLBACK_LOGO = '/file.svg'

interface AdvertisementColumnsProps {
  onEdit: (advertisement: Advertisement) => void
}

export function advertisementColumns({
  onEdit,
}: AdvertisementColumnsProps): ColumnDef<Advertisement>[] {
  return [
    // Logo
    {
      accessorKey: 'uploadAdvertisementLogo',
      header: 'Logo',
      cell: ({ row }) => (
        <div className="h-16 w-16 overflow-hidden rounded-md">
          <Image
            src={row.original.uploadAdvertisementLogo || FALLBACK_LOGO}
            alt="Advertisement"
            width={64}
            height={64}
            className="h-full w-full object-cover"
          />
        </div>
      ),
    },

    // Advertisement Location
    {
      accessorKey: 'advertisementLocationId.advertisementLocationName',
      header: 'Advertisement Location',
      cell: ({ row }) => (
        <p className="font-medium">
          {row.original.advertisementLocationId?.advertisementLocationName ??
            FALLBACK}
        </p>
      ),
    },

    // Status
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <AdvertisementStatusBadge status={row.original.status ?? 'pending'} />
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
        <AdvertisementActions advertisement={row.original} onEdit={onEdit} />
      ),
    },
  ]
}
