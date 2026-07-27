'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { CalendarDays, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { DataTable } from '@/components/common/data-table/data-table'
import { DataTableToolbar } from '@/components/common/data-table/data-table-toolbar'
import { DataTablePagination } from '@/components/common/data-table/data-table-pagination'

import { EmptyState } from '@/components/common/empty-state'
import { EntityPageHeader } from '@/components/common/entity-page-header'
import EntitySkeleton from '@/components/common/entity-skeleton'
import { ErrorState } from '@/components/common/error-state'

import { useMasterDataList } from '@/shared/master-data/useMasterDataList'

import { eventTypeResource } from '@/features/exhibition/resources/event-type.resource'
import { entryTypeResource } from '@/features/exhibition/resources/entry-type.resource'
import { exhibitionTypeResource } from '@/features/exhibition/resources/exhibition-type.resource'
import { stateResource } from '@/features/exhibition/resources/state.resource'

import { ExhibitionDialog } from '@/features/exhibition/components/exhibition-dialog'
import { ExhibitionForm } from '@/features/exhibition/components/exhibition-form'
import { exhibitionColumns } from '@/features/exhibition/components/exhibition-columns'

import { useCompanies } from '@/features/company/hooks/use-companies'
import { useVenues } from '@/features/venue/hooks/use-venues'

import { useExhibitions } from '@/features/exhibition/hooks/use-exhibitions'
import { useCreateExhibition } from '@/features/exhibition/hooks/use-create-exhibition'
import { useUpdateExhibition } from '@/features/exhibition/hooks/use-update-exhibition'

import type {
  Exhibition,
} from '@/features/exhibition/types/exhibition.types'

import type {
  ExhibitionFormValues,
} from '@/features/exhibition/schema/exhibition.schema'

export default function ExhibitionsPage() {
  /* -------------------------------------------------------------------------- */
  /* Dialog                                                                     */
  /* -------------------------------------------------------------------------- */

  const [open, setOpen] = useState(false)

  const [editingExhibition, setEditingExhibition] =
    useState<Exhibition | null>(null)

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

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
  } = useExhibitions({
    page,
    limit: 10,
    search,
    sortBy,
    order,
  })

  const exhibitions = data?.data ?? []

  const pagination = data?.pagination

  /* -------------------------------------------------------------------------- */
  /* Master Data                                                                */
  /* -------------------------------------------------------------------------- */

  const { data: eventTypesData = [] } =
    useMasterDataList(eventTypeResource)

  const { data: entryTypesData = [] } =
    useMasterDataList(entryTypeResource)

  const { data: exhibitionTypesData = [] } =
    useMasterDataList(exhibitionTypeResource)

  const { data: statesData = [] } =
    useMasterDataList(stateResource)

  /* -------------------------------------------------------------------------- */
  /* Entity Lookups                                                             */
  /* -------------------------------------------------------------------------- */

  const { data: companiesResponse } = useCompanies({
    page: 1,
    limit: 1000,
  })

  const { data: venuesResponse } = useVenues({
    page: 1,
    limit: 1000,
  })

  /* -------------------------------------------------------------------------- */
  /* Mutations                                                                  */
  /* -------------------------------------------------------------------------- */

  const createExhibitionMutation =
    useCreateExhibition()

  const updateExhibitionMutation =
    useUpdateExhibition()


/* -------------------------------------------------------------------------- */
  /* Dropdown Data                                                              */
  /* -------------------------------------------------------------------------- */

  const eventTypes = useMemo(
    () =>
      eventTypesData.map((item) => ({
        _id: item._id,
        label: item.eventTypeName,
      })),
    [eventTypesData],
  )

  const entryTypes = useMemo(
    () =>
      entryTypesData.map((item) => ({
        _id: item._id,
        label: item.entryTypeName,
      })),
    [entryTypesData],
  )

  const exhibitionTypes = useMemo(
    () =>
      exhibitionTypesData.map((item) => ({
        _id: item._id,
        label: item.exhibitionTypeName,
      })),
    [exhibitionTypesData],
  )

  const states = useMemo(
    () =>
      statesData.map((item) => ({
        _id: item._id,
        label: item.state,
      })),
    [statesData],
  )

  const companies = useMemo(
    () =>
      (companiesResponse?.data ?? []).map((item) => ({
        _id: item._id,
        label: item.companyName,
      })),
    [companiesResponse],
  )

  const venues = useMemo(
    () =>
      (venuesResponse?.data ?? []).map((item) => ({
        _id: item._id,
        label: item.venueName,
      })),
    [venuesResponse],
  )

  /* -------------------------------------------------------------------------- */
  /* Table                                                                      */
  /* -------------------------------------------------------------------------- */

  const columns = useMemo(
    () =>
      exhibitionColumns({
        onEdit: (exhibition) => {
          setEditingExhibition(exhibition)
          setOpen(true)
        },
      }),
    [],
  )

  /* -------------------------------------------------------------------------- */
  /* Form                                                                       */
  /* -------------------------------------------------------------------------- */

  const defaultValues: ExhibitionFormValues = {
    eventTypeId: '',

    eventName: '',

    eventShortName: '',

    startDate: undefined as never,

    endDate: undefined as never,

    month: '',

    year: '',

    entryTypeId: '',

    stateId: '',

    city: '',

    venueId: '',

    website: '',

    companyId: '',

    exhibitionTypeId: '',

    uploadEventLogo: null,

    frequency: '',

    aboutExhibition: '',

    exhibitorProfile: '',

    speciality: '',

    visitorProfile: '',
  }

  const formDefaultValues: ExhibitionFormValues =
    editingExhibition
      ? {
          eventTypeId:
            editingExhibition.eventTypeId._id,

          eventName:
            editingExhibition.eventName,

          eventShortName:
            editingExhibition.eventShortName,

          startDate: new Date(
            editingExhibition.startDate,
          ),

          endDate: new Date(
            editingExhibition.endDate,
          ),

          month:
            editingExhibition.month,

          year:
            editingExhibition.year,

          entryTypeId:
            editingExhibition.entryTypeId._id,

          stateId:
            editingExhibition.stateId._id,

          city:
            editingExhibition.city,

          venueId:
            editingExhibition.venueId?._id ??
            '',

          website:
            editingExhibition.website,

          companyId:
            editingExhibition.companyId?._id ??
            '',

          exhibitionTypeId:
            editingExhibition
              .exhibitionTypeId?._id ?? '',

          uploadEventLogo: null,

          frequency:
            editingExhibition.frequency ?? '',

          aboutExhibition:
            editingExhibition.aboutExhibition ??
            '',

          exhibitorProfile:
            editingExhibition.exhibitorProfile ??
            '',

          speciality:
            editingExhibition.speciality ??
            '',

          visitorProfile:
            editingExhibition.visitorProfile ??
            '',
        }
      : defaultValues


/* -------------------------------------------------------------------------- */
  /* Handlers                                                                   */
  /* -------------------------------------------------------------------------- */

  const handleAddExhibition = useCallback(() => {
    setEditingExhibition(null)

    setOpen(true)
  }, [])

  const handleSubmit = useCallback<
    SubmitHandler<ExhibitionFormValues>
  >(
    async (values) => {
      try {
        if (editingExhibition) {
          await updateExhibitionMutation.mutateAsync({
            id: editingExhibition._id,
            payload: values,
          })
        } else {
          await createExhibitionMutation.mutateAsync(
            values,
          )
        }

        setEditingExhibition(null)

        setOpen(false)
      } catch {
        // handled by mutation hook
      }
    },
    [
      editingExhibition,
      createExhibitionMutation,
      updateExhibitionMutation,
    ],
  )

  const isFormPending =
    createExhibitionMutation.isPending ||
    updateExhibitionMutation.isPending

  /* -------------------------------------------------------------------------- */
  /* Loading / Error                                                            */
  /* -------------------------------------------------------------------------- */

  if (isPending) {
    return (
      <EntitySkeleton title="Exhibitions" />
    )
  }

  if (isError) {
    return (
      <ErrorState
        error={error}
        retry={refetch}
      />
    )
  }

return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={
            <CalendarDays className="h-5 w-5 bg-primary" />
          }
          title="Exhibitions"
          description="Manage exhibitions available in ExpoCon."
          actions={
            <Button
              onClick={handleAddExhibition}
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Exhibition
            </Button>
          }
        />

        <DataTableToolbar
          search={{
            value: search,
            onChange: setSearch,
            placeholder: 'Search exhibitions...',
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

                case 'eventName-asc':
                  setSortBy('eventName')
                  setOrder('asc')
                  break

                case 'eventName-desc':
                  setSortBy('eventName')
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
                label: 'Event Name (A-Z)',
                value: 'eventName-asc',
              },
              {
                label: 'Event Name (Z-A)',
                value: 'eventName-desc',
              },
            ],
            placeholder: 'Sort by',
          }}
        />

        {exhibitions.length === 0 ? (
          <EmptyState
            title="No exhibitions found"
            description="Create your first exhibition to get started."
          />
        ) : (
          <>
            <DataTable
              columns={columns}
              data={exhibitions}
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

<ExhibitionDialog
        open={open}
        onOpenChange={(open) => {
          if (!isFormPending) {
            setOpen(open)

            if (!open) {
              setEditingExhibition(null)
            }
          }
        }}
        isEditing={Boolean(editingExhibition)}
        isPending={isFormPending}
      >
        <ExhibitionForm
          defaultValues={formDefaultValues}
          eventTypes={eventTypes}
          entryTypes={entryTypes}
          states={states}
          venues={venues}
          companies={companies}
          exhibitionTypes={exhibitionTypes}
          existingLogo={
            editingExhibition?.uploadEventLogo
          }
          submitLabel={
            editingExhibition
              ? 'Update Exhibition'
              : 'Create Exhibition'
          }
          isPending={isFormPending}
          onSubmit={handleSubmit}
        />
      </ExhibitionDialog>
    </>
  )
}