'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { Building2, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { DataTable } from '@/components/common/data-table/data-table'
import { DataTablePagination } from '@/components/common/data-table/data-table-pagination'
import { DataTableToolbar } from '@/components/common/data-table/data-table-toolbar'
import { EmptyState } from '@/components/common/empty-state'
import { EntityPageHeader } from '@/components/common/entity-page-header'
import { ErrorState } from '@/components/common/error-state'
import EntitySkeleton from '@/components/common/entity-skeleton'

import { useMasterDataList } from '@/shared/master-data/useMasterDataList'

import { stateResource } from '@/features/association/resources/state.resource'

import { VenueColumns } from '@/features/venue/components/venue-columns'
import { VenueDialog } from '@/features/venue/components/venue-dialog'
import { VenueForm } from '@/features/venue/components/venue-form'

import { useCreateVenue } from '@/features/venue/hooks/use-create-venue'
import { useUpdateVenue } from '@/features/venue/hooks/use-update-venue'
import { useVenues } from '@/features/venue/hooks/use-venues'

import type { VenueFormValues } from '@/features/venue/schema/venue.schema'
import type { Venue } from '@/features/venue/types/venue.types'

export default function VenuesPage() {
  /* -------------------------------------------------------------------------- */
  /* Dialog                                                                     */
  /* -------------------------------------------------------------------------- */

  const [open, setOpen] = useState(false)

  const [editingVenue, setEditingVenue] = useState<Venue | null>(null)

  /* -------------------------------------------------------------------------- */
  /* Table State                                                                */
  /* -------------------------------------------------------------------------- */

  const [search, setSearch] = useState('')

  const [page, setPage] = useState(1)

  const [sortBy, setSortBy] = useState('createdAt')

  const [order, setOrder] = useState<'asc' | 'desc'>('desc')

  useEffect(() => {
    setPage(1)
  }, [search])

  useEffect(() => {
    setPage(1)
  }, [sortBy, order])

  /* -------------------------------------------------------------------------- */
  /* Queries                                                                    */
  /* -------------------------------------------------------------------------- */

  const { data, isPending, isError, error, refetch } = useVenues({
    page,
    limit: 10,
    search,
    sortBy,
    order,
  })

  const venues = data?.data ?? []

  const pagination = data?.pagination

  const { data: statesData = [] } = useMasterDataList(stateResource)

  /* -------------------------------------------------------------------------- */
  /* Mutations                                                                  */
  /* -------------------------------------------------------------------------- */

  const createVenueMutation = useCreateVenue()

  const updateVenueMutation = useUpdateVenue()

  /* -------------------------------------------------------------------------- */
  /* Dropdowns                                                                  */
  /* -------------------------------------------------------------------------- */

  const states = useMemo(
    () =>
      statesData.map((item) => ({
        _id: item._id,
        label: item.state,
      })),
    [statesData],
  )

  /* -------------------------------------------------------------------------- */
  /* Table                                                                      */
  /* -------------------------------------------------------------------------- */

  const columns = useMemo(
    () =>
      VenueColumns({
        onEdit: (venue) => {
          setEditingVenue(venue)
          setOpen(true)
        },
      }),
    [],
  )

  /* -------------------------------------------------------------------------- */
  /* Form                                                                       */
  /* -------------------------------------------------------------------------- */

  const defaultValues: VenueFormValues = {
    venueName: '',
    stateId: '',
    city: '',
    address: '',
    website: '',
    featured: false,
    mapLink: '',
    phone: '',
    uploadVenuePhoto: null,
    uploadVenueLayout: null,
  }

  const formDefaultValues: VenueFormValues = editingVenue
    ? {
        venueName: editingVenue.venueName,
        stateId: editingVenue.stateId._id,
        city: editingVenue.city,
        address: editingVenue.address,
        website: editingVenue.website,
        featured: editingVenue.featured,
        mapLink: editingVenue.mapLink ?? '',
        phone: editingVenue.phone ?? '',
        uploadVenuePhoto: null,
        uploadVenueLayout: null,
      }
    : defaultValues

  /* -------------------------------------------------------------------------- */
  /* Handlers                                                                   */
  /* -------------------------------------------------------------------------- */

  const handleAddVenue = useCallback(() => {
    setEditingVenue(null)
    setOpen(true)
  }, [])

  const handleSubmit = useCallback<SubmitHandler<VenueFormValues>>(
    async (values) => {
      try {
        if (editingVenue) {
          await updateVenueMutation.mutateAsync({
            id: editingVenue._id,
            payload: values,
          })
        } else {
          if (!values.uploadVenuePhoto) {
            return
          }

          await createVenueMutation.mutateAsync(values)
        }

        setEditingVenue(null)
        setOpen(false)
      } catch {
        // handled by mutation hook
      }
    },
    [editingVenue, createVenueMutation, updateVenueMutation],
  )

  const isFormPending =
    createVenueMutation.isPending || updateVenueMutation.isPending

  if (isPending) {
    return <EntitySkeleton title="Venues" />
  }

  if (isError) {
    return <ErrorState error={error} retry={refetch} />
  }

  return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={<Building2 className="h-5 w-5 bg-primary" />}
          title="Venues"
          description="Manage venues available in ExpoCon."
          actions={
            <Button
              onClick={handleAddVenue}
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Venue
            </Button>
          }
        />

        <DataTableToolbar
          search={{
            value: search,
            onChange: setSearch,
            placeholder: 'Search venues...',
          }}
          sort={{
            value: `${sortBy}-${order}`,
            onChange: (value) => {
              if (!value) return

              switch (value) {
                case 'createdAt-desc':
                  setSortBy('createdAt')
                  setOrder('desc')
                  break

                case 'createdAt-asc':
                  setSortBy('createdAt')
                  setOrder('asc')
                  break

                case 'venueName-asc':
                  setSortBy('venueName')
                  setOrder('asc')
                  break

                case 'venueName-desc':
                  setSortBy('venueName')
                  setOrder('desc')
                  break
              }
            },
            options: [
              {
                label: 'Latest',
                value: 'createdAt-desc',
              },
              {
                label: 'Oldest',
                value: 'createdAt-asc',
              },
              {
                label: 'Venue Name (A-Z)',
                value: 'venueName-asc',
              },
              {
                label: 'Venue Name (Z-A)',
                value: 'venueName-desc',
              },
            ],
            placeholder: 'Sort by',
          }}
        />

        {venues.length === 0 ? (
          <EmptyState
            title="No venues found"
            description="Create your first venue to get started."
          />
        ) : (
          <>
            <DataTable columns={columns} data={venues} isLoading={isPending} />

            {pagination && (
              <DataTablePagination
                page={pagination.page}
                totalPages={pagination.totalPages}
                totalItems={pagination.total}
                pageSize={pagination.limit}
                onPageChange={setPage}
              />
            )}
          </>
        )}
      </div>

      <VenueDialog
        open={open}
        onOpenChange={(open) => {
          if (!isFormPending) {
            setOpen(open)

            if (!open) {
              setEditingVenue(null)
            }
          }
        }}
        isEditing={Boolean(editingVenue)}
        isPending={isFormPending}
      >
        <VenueForm
          defaultValues={formDefaultValues}
          states={states}
          existingVenuePhoto={editingVenue?.uploadVenuePhoto}
          existingVenueLayout={editingVenue?.uploadVenueLayout}
          submitLabel={editingVenue ? 'Update Venue' : 'Create Venue'}
          isPending={isFormPending}
          onSubmit={handleSubmit}
        />
      </VenueDialog>
    </>
  )
}
