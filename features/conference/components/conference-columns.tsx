'use client'

import type { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

import type { Conference } from '../types/conference.types'

import { ConferenceStatusBadge } from './conference-status-badge'
import { ConferenceActions } from './conference-actions'

const FALLBACK = '—'
const FALLBACK_LOGO = '/file.svg'

interface ConferenceColumnsProps {
  onEdit: (conference: Conference) => void
}

export function conferenceColumns({
  onEdit,
}: ConferenceColumnsProps): ColumnDef<Conference>[] {
  return [
    /* ---------------------------------------------------------------------- */
    /* Logo                                                                    */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'uploadConferenceLogo',
      header: 'Logo',

      cell: ({ row }) => (
        <div className="h-16 w-16 overflow-hidden rounded-md border">
          <Image
            src={row.original.uploadConferenceLogo ?? FALLBACK_LOGO}
            alt={row.original.conferenceName ?? 'Conference'}
            width={64}
            height={64}
            className="h-full w-full object-cover"
          />
        </div>
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Conference                                                              */
    /* ---------------------------------------------------------------------- */

    {
      id: 'conference',

      header: 'Conference',

      cell: ({ row }) => (
        <div className="space-y-1">
          <p className="font-medium">
            {row.original.conferenceName || FALLBACK}
          </p>

          <p className="text-xs text-muted-foreground">
            {row.original.conferenceShortName || FALLBACK}
          </p>
        </div>
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Conference Type                                                         */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'conferenceTypeId.conferenceTypeName',

      header: 'Conference Type',

      cell: ({ row }) =>
        row.original.conferenceTypeId?.conferenceTypeName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Conference Segment                                                      */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'conferenceSegmentId.conferenceSegmentName',

      header: 'Conference Segment',

      cell: ({ row }) =>
        row.original.conferenceSegmentId?.conferenceSegmentName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Entry Type                                                              */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'entryTypeId.entryTypeName',

      header: 'Entry Type',

      cell: ({ row }) => row.original.entryTypeId?.entryTypeName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Duration                                                                */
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
    /* Month / Year                                                            */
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
    /* Location                                                                */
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
    /* Venue                                                                   */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'venueId.venueName',

      header: 'Venue',

      cell: ({ row }) => row.original.venueId?.venueName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Company                                                                 */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'companyId.companyName',

      header: 'Company',

      cell: ({ row }) => row.original.companyId?.companyName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Association                                                             */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'associationId.associationName',

      header: 'Association',

      cell: ({ row }) =>
        row.original.associationId?.associationName ?? FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Website                                                                 */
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
    /* Frequency                                                               */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'frequency',

      header: 'Frequency',

      cell: ({ row }) => row.original.frequency || FALLBACK,
    },

    /* ---------------------------------------------------------------------- */
    /* Status                                                                  */
    /* ---------------------------------------------------------------------- */

    {
      accessorKey: 'status',

      header: 'Status',

      cell: ({ row }) => (
        <ConferenceStatusBadge status={row.original.status ?? 'pending'} />
      ),
    },

    /* ---------------------------------------------------------------------- */
    /* Created By                                                              */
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
    /* Actions                                                                 */
    /* ---------------------------------------------------------------------- */

    {
      id: 'actions',

      header: '',

      enableSorting: false,

      cell: ({ row }) => (
        <ConferenceActions conference={row.original} onEdit={onEdit} />
      ),
    },
  ]
}
