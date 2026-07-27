'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { ImageIcon, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { DataTable } from '@/components/common/data-table/data-table'
import { DataTablePagination } from '@/components/common/data-table/data-table-pagination'
import { DataTableToolbar } from '@/components/common/data-table/data-table-toolbar'

import { EmptyState } from '@/components/common/empty-state'
import { EntityPageHeader } from '@/components/common/entity-page-header'
import EntitySkeleton from '@/components/common/entity-skeleton'
import { ErrorState } from '@/components/common/error-state'

import { useMasterDataList } from '@/shared/master-data/useMasterDataList'

import { advertisementLocationResource } from '@/features/admin/advertisement-locations/resource'

import { advertisementColumns } from '@/features/advertisement/components/advertisement-columns'
import { AdvertisementDialog } from '@/features/advertisement/components/advertisement-dialog'
import { AdvertisementForm } from '@/features/advertisement/components/advertisement-form'

import { useAdvertisements } from '@/features/advertisement/hooks/use-advertisements'
import { useCreateAdvertisement } from '@/features/advertisement/hooks/use-create-advertisement'
import { useUpdateAdvertisement } from '@/features/advertisement/hooks/use-update-advertisement'

import type { Advertisement } from '@/features/advertisement/types/advertisement.types'

import type { AdvertisementFormValues } from '@/features/advertisement/schema/advertisement.schema'

export default function AdvertisementsPage() {
  /* -------------------------------------------------------------------------- */
  /* Dialog                                                                     */
  /* -------------------------------------------------------------------------- */

  const [open, setOpen] = useState(false)

  const [editingAdvertisement, setEditingAdvertisement] =
    useState<Advertisement | null>(null)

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

  const { data, isPending, isError, error, refetch } = useAdvertisements({
    page,
    limit: 10,
    search,
    sortBy,
    order,
  })

  const advertisements = data?.data ?? []

  const pagination = data?.pagination

  /* -------------------------------------------------------------------------- */
  /* Master Data                                                                */
  /* -------------------------------------------------------------------------- */

  const { data: advertisementLocationsData = [] } = useMasterDataList(
    advertisementLocationResource,
  )

  /* -------------------------------------------------------------------------- */
  /* Mutations                                                                  */
  /* -------------------------------------------------------------------------- */

  const createAdvertisementMutation = useCreateAdvertisement()

  const updateAdvertisementMutation = useUpdateAdvertisement()

  /* -------------------------------------------------------------------------- */
  /* Dropdown Data                                                              */
  /* -------------------------------------------------------------------------- */

  const advertisementLocations = useMemo(
    () =>
      advertisementLocationsData.map((item) => ({
        _id: item._id,
        label: item.advertisementLocationName,
      })),
    [advertisementLocationsData],
  )

  /* -------------------------------------------------------------------------- */
  /* Table                                                                      */
  /* -------------------------------------------------------------------------- */

  const columns = useMemo(
    () =>
      advertisementColumns({
        onEdit: (advertisement) => {
          setEditingAdvertisement(advertisement)

          setOpen(true)
        },
      }),
    [],
  )

  /* -------------------------------------------------------------------------- */
  /* Form                                                                       */
  /* -------------------------------------------------------------------------- */

  const defaultValues: AdvertisementFormValues = {
    advertisementLocationId: '',

    uploadAdvertisementLogo: null,
  }

  const formDefaultValues: AdvertisementFormValues = editingAdvertisement
    ? {
        advertisementLocationId:
          editingAdvertisement.advertisementLocationId._id,

        uploadAdvertisementLogo: null,
      }
    : defaultValues

  /* -------------------------------------------------------------------------- */
  /* Handlers                                                                   */
  /* -------------------------------------------------------------------------- */

  const handleAddAdvertisement = useCallback(() => {
    setEditingAdvertisement(null)

    setOpen(true)
  }, [])

  const handleSubmit = useCallback<SubmitHandler<AdvertisementFormValues>>(
    async (values) => {
      try {
        if (editingAdvertisement) {
          await updateAdvertisementMutation.mutateAsync({
            id: editingAdvertisement._id,
            payload: values,
          })
        } else {
          await createAdvertisementMutation.mutateAsync(values)
        }

        setEditingAdvertisement(null)

        setOpen(false)
      } catch {
        // handled by mutation hook
      }
    },
    [
      editingAdvertisement,
      createAdvertisementMutation,
      updateAdvertisementMutation,
    ],
  )

  const isFormPending =
    createAdvertisementMutation.isPending ||
    updateAdvertisementMutation.isPending

  /* -------------------------------------------------------------------------- */
  /* Loading / Error                                                            */
  /* -------------------------------------------------------------------------- */

  if (isPending) {
    return <EntitySkeleton title="Advertisements" />
  }

  if (isError) {
    return <ErrorState error={error} retry={refetch} />
  }

  return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={<ImageIcon className="h-5 w-5 bg-primary" />}
          title="Advertisements"
          description="Manage advertisements available in ExpoCon."
          actions={
            <Button
              onClick={handleAddAdvertisement}
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Advertisement
            </Button>
          }
        />

        <DataTableToolbar
          search={{
            value: search,
            onChange: setSearch,
            placeholder: 'Search advertisements...',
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

                case 'advertisementLocationId-asc':
                  setSortBy('advertisementLocationId')
                  setOrder('asc')
                  break

                case 'advertisementLocationId-desc':
                  setSortBy('advertisementLocationId')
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
                label: 'Advertisement Location (A-Z)',
                value: 'advertisementLocationId-asc',
              },
              {
                label: 'Advertisement Location (Z-A)',
                value: 'advertisementLocationId-desc',
              },
            ],
            placeholder: 'Sort by',
          }}
        />

        {advertisements.length === 0 ? (
          <EmptyState
            title="No advertisements found"
            description="Create your first advertisement to get started."
          />
        ) : (
          <>
            <DataTable
              columns={columns}
              data={advertisements}
              isLoading={isPending}
            />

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

      <AdvertisementDialog
        open={open}
        onOpenChange={(open) => {
          if (!isFormPending) {
            setOpen(open)

            if (!open) {
              setEditingAdvertisement(null)
            }
          }
        }}
        isEditing={Boolean(editingAdvertisement)}
        isPending={isFormPending}
      >
        <AdvertisementForm
          defaultValues={formDefaultValues}
          advertisementLocations={advertisementLocations}
          existingLogo={editingAdvertisement?.uploadAdvertisementLogo}
          submitLabel={
            editingAdvertisement
              ? 'Update Advertisement'
              : 'Create Advertisement'
          }
          isPending={isFormPending}
          onSubmit={handleSubmit}
        />
      </AdvertisementDialog>
    </>
  )
}
