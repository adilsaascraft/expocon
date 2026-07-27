'use client'

import type { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

import { Badge } from '@/components/ui/badge'

import type { Venue } from '../types/venue.types'
import { VenueActions } from './venue-actions'
import { VenueStatusBadge } from './venue-status-badge'

const FALLBACK = '—'
const FALLBACK_IMAGE = '/file.svg'

interface VenueColumnsProps {
  onEdit: (venue: Venue) => void
}

export function VenueColumns({
  onEdit,
}: VenueColumnsProps): ColumnDef<Venue>[] {
  return [
    // Venue Photo
    {
      accessorKey: 'uploadVenuePhoto',
      header: 'Photo',
      cell: ({ row }) => (
        <div className="h-16 w-16 overflow-hidden rounded-md">
          <Image
            src={row.original.uploadVenuePhoto || FALLBACK_IMAGE}
            alt={row.original.venueName || 'Venue'}
            width={64}
            height={64}
            className="h-full w-full object-cover"
          />
        </div>
      ),
    },

    // Venue
    {
      accessorKey: 'venueName',
      header: 'Venue',
      cell: ({ row }) => (
        <p className="font-medium">{row.original.venueName || FALLBACK}</p>
      ),
    },

    // Contact
    {
      id: 'contact',
      header: 'Contact Details',
      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{row.original.phone || FALLBACK}</p>
        </div>
      ),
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

    // Map
    {
      accessorKey: 'mapLink',
      header: 'Map',
      cell: ({ row }) =>
        row.original.mapLink ? (
          <a
            href={row.original.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-background underline"
          >
            View Map
          </a>
        ) : (
          FALLBACK
        ),
    },

    // Venue Layout
    {
      accessorKey: 'uploadVenueLayout',
      header: 'Layout',
      cell: ({ row }) =>
        row.original.uploadVenueLayout ? (
          <a
            href={row.original.uploadVenueLayout}
            target="_blank"
            rel="noopener noreferrer"
            className="text-background underline"
          >
            View PDF
          </a>
        ) : (
          FALLBACK
        ),
    },

    // Featured
    {
      accessorKey: 'featured',
      header: 'Featured',
      cell: ({ row }) =>
        row.original.featured ? (
          <Badge className="border-green-200 bg-green-100 text-green-700">
            Yes
          </Badge>
        ) : (
          <Badge className="border-gray-200 bg-gray-100 text-gray-600">
            No
          </Badge>
        ),
    },

    // Status
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <VenueStatusBadge status={row.original.status || 'pending'} />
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
      cell: ({ row }) => <VenueActions venue={row.original} onEdit={onEdit} />,
    },
  ]
}
