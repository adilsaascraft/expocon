'use client'

import type { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

import { Badge } from '@/components/ui/badge'

import type { Company } from '../types/company.types'
import { CompanyStatusBadge } from './company-status-badge'
import { CompanyActions } from './company-actions'

const FALLBACK = '—'
const FALLBACK_LOGO = '/file.svg'


interface CompanyColumnsProps {
  onEdit: (company: Company) => void
}

export function companyColumns({
  onEdit,
}: CompanyColumnsProps): ColumnDef<Company>[] {
  return [
   {
  accessorKey: 'uploadLogo',
  header: 'Logo',
  cell: ({ row }) => (
    <div className="h-16 w-16 overflow-hidden rounded-md">
      <Image
        src={row.original.uploadLogo || FALLBACK_LOGO}
        alt={row.original.companyName || 'Company'}
        width={64}
        height={64}
        className="h-full w-full object-cover"
      />
    </div>
  ),
},

// Company
{
  accessorKey: 'companyName',
  header: 'Company',
  cell: ({ row }) => (
    <p className="font-medium">
      {row.original.companyName || FALLBACK}
    </p>
  ),
},


    // 2. Company Type
    {
      accessorKey: 'companyTypeId.companyTypeName',
      header: 'Company Type',
      cell: ({ row }) =>
        row.original.companyTypeId?.companyTypeName || FALLBACK,
    },

    // 3. Contact
    {
      id: 'contact',
      header: 'Contact Details',
      cell: ({ row }) => (
        <div className="space-y-1 text-sm">
          <p>{row.original.companyEmail || FALLBACK}</p>
          <p>{row.original.mobile || FALLBACK}</p>
          <p>{row.original.phone || FALLBACK}</p>
        </div>
      ),
    },

    // 4. Location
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

    // 5. Address
    {
      accessorKey: 'address',
      header: 'Address',
      cell: ({ row }) => row.original.address || FALLBACK,
    },

    // 6. Website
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

    // 7. Map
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

    // 8. Featured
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

    // 9. Status
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <CompanyStatusBadge status={row.original.status || 'pending'} />
      ),
    },

    // 10. Created By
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
        <CompanyActions company={row.original} onEdit={onEdit} />
      ),
    },
  ]
}