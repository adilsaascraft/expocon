'use client'

import type { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

import type { Exhibition } from '../types/exhibition.types'

import { ExhibitionStatusBadge } from './exhibition-status-badge'
import { ExhibitionActions } from './exhibition-actions'

const FALLBACK = '—'
const FALLBACK_LOGO = '/file.svg'

interface ExhibitionColumnsProps {
  onEdit: (exhibition: Exhibition) => void
}

export function exhibitionColumns({
  onEdit,
}: ExhibitionColumnsProps): ColumnDef<Exhibition>[] {
  return [
    /* ---------------------------------------------------------------------- */
    /* Logo                                                                    */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'uploadEventLogo',
      header: 'Logo',
      cell: ({ row }) => (
        <div className="h-16 w-16 overflow-hidden rounded-md border">
          <Image
            src={row.original.uploadEventLogo ?? FALLBACK_LOGO}
            alt={row.original.eventName ?? 'Exhibition'}
            width={64}
            height={64}
            className="h-full w-full object-cover"
          />
        </div>
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Event                                                                    */
    /* ---------------------------------------------------------------------- */

    {
      id: 'event',
      header: 'Exhibition',
      cell: ({ row }) => (
        <div className="space-y-1">
          <p className="font-medium">{row.original.eventName || FALLBACK}</p>

          <p className="text-xs text-muted-foreground">
            {row.original.eventShortName || FALLBACK}
          </p>
        </div>
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Exhibition Type                                                          */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'exhibitionTypeId.exhibitionTypeName',

      header: 'Exhibition Type',

      cell: ({ row }) =>
        row.original.exhibitionTypeId?.exhibitionTypeName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Event Type                                                               */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'eventTypeId.eventTypeName',
      header: 'Event Type',

      cell: ({ row }) => row.original.eventTypeId?.eventTypeName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Entry Type                                                               */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'entryTypeId.entryTypeName',
      header: 'Entry Type',

      cell: ({ row }) => row.original.entryTypeId?.entryTypeName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Date                                                                      */
    /* ---------------------------------------------------------------------- */

    {
      id: 'date',

      header: 'Duration',

      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{new Date(row.original.startDate).toLocaleDateString()}</p>

          <p className="text-muted-foreground">
            {new Date(row.original.endDate).toLocaleDateString()}
          </p>
        </div>
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Month / Year                                                             */
    /* ---------------------------------------------------------------------- */

    {
      id: 'monthYear',

      header: 'Month / Year',

      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{row.original.month}</p>

          <p className="text-muted-foreground">{row.original.year}</p>
        </div>
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Location                                                                  */
    /* ---------------------------------------------------------------------- */

    {
      id: 'location',

      header: 'Location',

      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{row.original.stateId?.state ?? FALLBACK}</p>

          <p>{row.original.city}</p>
        </div>
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Venue                                                                    */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'venueId.venueName',

      header: 'Venue',

      cell: ({ row }) => row.original.venueId?.venueName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Company                                                                  */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'companyId.companyName',

      header: 'Company',

      cell: ({ row }) => row.original.companyId?.companyName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Website                                                                  */
    /* ---------------------------------------------------------------------- */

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

    /* ---------------------------------------------------------------------- */
    /* Frequency                                                                */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'frequency',

      header: 'Frequency',

      cell: ({ row }) => row.original.frequency || FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Status                                                                   */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'status',

      header: 'Status',

      cell: ({ row }) => (
        <ExhibitionStatusBadge status={row.original.status ?? 'pending'} />
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Created By                                                               */
    /* ---------------------------------------------------------------------- */

    {
      id: 'createdBy',

      header: 'Created By',

      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{row.original.createdBy?.fullName ?? FALLBACK}</p>

          <p className="text-muted-foreground">
            {row.original.createdBy?.role ?? FALLBACK}
          </p>
        </div>
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Actions                                                                  */
    /* ---------------------------------------------------------------------- */

    {
      id: 'actions',

      header: '',

      enableSorting: false,

      cell: ({ row }) => (
        <ExhibitionActions exhibition={row.original} onEdit={onEdit} />
      ),
    },
  ]
}