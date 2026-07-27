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

import { conferenceTypeResource } from '@/features/conference/resources/conference-type.resource'
import { conferenceSegmentResource } from '@/features/conference/resources/conference-segment.resource'
import { entryTypeResource } from '@/features/conference/resources/entry-type.resource'
import { stateResource } from '@/features/conference/resources/state.resource'

import { ConferenceDialog } from '@/features/conference/components/conference-dialog'
import { ConferenceForm } from '@/features/conference/components/conference-form'
import { conferenceColumns } from '@/features/conference/components/conference-columns'

import { useCompanies } from '@/features/company/hooks/use-companies'
import { useVenues } from '@/features/venue/hooks/use-venues'
import { useAssociations } from '@/features/association/hooks/use-associations'

import { useConferences } from '@/features/conference/hooks/use-conferences'
import { useCreateConference } from '@/features/conference/hooks/use-create-conference'
import { useUpdateConference } from '@/features/conference/hooks/use-update-conference'

import type { Conference } from '@/features/conference/types/conference.types'

import type { ConferenceFormValues } from '@/features/conference/schema/conference.schema'

export default function ConferencesPage() {
  /* -------------------------------------------------------------------------- */
  /* Dialog                                                                     */
  /* -------------------------------------------------------------------------- */

  const [open, setOpen] = useState(false)

  const [editingConference, setEditingConference] = useState<Conference | null>(
    null,
  )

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

  const { data, isPending, isError, error, refetch } = useConferences({
    page,
    limit: 10,
    search,
    sortBy,
    order,
  })

  const conferences = data?.data ?? []

  const pagination = data?.pagination

  /* -------------------------------------------------------------------------- */
  /* Master Data                                                                */
  /* -------------------------------------------------------------------------- */

  const { data: conferenceTypesData = [] } = useMasterDataList(
    conferenceTypeResource,
  )

  const { data: conferenceSegmentsData = [] } = useMasterDataList(
    conferenceSegmentResource,
  )

  const { data: entryTypesData = [] } = useMasterDataList(entryTypeResource)

  const { data: statesData = [] } = useMasterDataList(stateResource)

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

  const { data: associationsResponse } = useAssociations({
    page: 1,
    limit: 1000,
  })

  /* -------------------------------------------------------------------------- */
  /* Mutations                                                                  */
  /* -------------------------------------------------------------------------- */

  const createConferenceMutation = useCreateConference()

  const updateConferenceMutation = useUpdateConference()

  /* -------------------------------------------------------------------------- */
  /* Dropdown Data                                                              */
  /* -------------------------------------------------------------------------- */

  const conferenceTypes = useMemo(
    () =>
      conferenceTypesData.map((item) => ({
        _id: item._id,
        label: item.conferenceTypeName,
      })),
    [conferenceTypesData],
  )

  const conferenceSegments = useMemo(
    () =>
      conferenceSegmentsData.map((item) => ({
        _id: item._id,
        label: item.conferenceSegmentName,
      })),
    [conferenceSegmentsData],
  )

  const entryTypes = useMemo(
    () =>
      entryTypesData.map((item) => ({
        _id: item._id,
        label: item.entryTypeName,
      })),
    [entryTypesData],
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

  const associations = useMemo(
    () =>
      (associationsResponse?.data ?? []).map((item) => ({
        _id: item._id,
        label: item.associationName,
      })),
    [associationsResponse],
  )

  /* -------------------------------------------------------------------------- */
  /* Table                                                                      */
  /* -------------------------------------------------------------------------- */

  const columns = useMemo(
    () =>
      conferenceColumns({
        onEdit: (conference) => {
          setEditingConference(conference)
          setOpen(true)
        },
      }),
    [],
  )

  /* -------------------------------------------------------------------------- */
  /* Form                                                                       */
  /* -------------------------------------------------------------------------- */

  const defaultValues: ConferenceFormValues = {
    conferenceTypeId: '',

    conferenceName: '',

    conferenceShortName: '',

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

    conferenceSegmentId: '',

    associationId: '',

    uploadConferenceLogo: null,

    committeeMember: '',

    frequency: '',

    aboutConference: '',
  }

  const formDefaultValues: ConferenceFormValues = editingConference
    ? {
        conferenceTypeId: editingConference.conferenceTypeId._id,

        conferenceName: editingConference.conferenceName,

        conferenceShortName: editingConference.conferenceShortName,

        startDate: new Date(editingConference.startDate),

        endDate: new Date(editingConference.endDate),

        month: editingConference.month,

        year: editingConference.year,

        entryTypeId: editingConference.entryTypeId._id,

        stateId: editingConference.stateId._id,

        city: editingConference.city,

        venueId: editingConference.venueId?._id ?? '',

        website: editingConference.website,

        companyId: editingConference.companyId?._id ?? '',

        conferenceSegmentId: editingConference.conferenceSegmentId?._id ?? '',

        associationId: editingConference.associationId?._id ?? '',

        uploadConferenceLogo: null,

        committeeMember: editingConference.committeeMember ?? '',

        frequency: editingConference.frequency ?? '',

        aboutConference: editingConference.aboutConference ?? '',
      }
    : defaultValues

  /* -------------------------------------------------------------------------- */
  /* Handlers                                                                   */
  /* -------------------------------------------------------------------------- */

  const handleAddConference = useCallback(() => {
    setEditingConference(null)

    setOpen(true)
  }, [])

  const handleSubmit = useCallback<SubmitHandler<ConferenceFormValues>>(
    async (values) => {
      try {
        if (editingConference) {
          await updateConferenceMutation.mutateAsync({
            id: editingConference._id,
            payload: values,
          })
        } else {
          await createConferenceMutation.mutateAsync(values)
        }

        setEditingConference(null)

        setOpen(false)
      } catch {
        // handled by mutation hook
      }
    },
    [editingConference, createConferenceMutation, updateConferenceMutation],
  )

  const isFormPending =
    createConferenceMutation.isPending || updateConferenceMutation.isPending

  /* -------------------------------------------------------------------------- */
  /* Loading / Error                                                            */
  /* -------------------------------------------------------------------------- */

  if (isPending) {
    return <EntitySkeleton title="Conferences" />
  }

  if (isError) {
    return <ErrorState error={error} retry={refetch} />
  }

  return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={<CalendarDays className="h-5 w-5 bg-primary" />}
          title="Conferences"
          description="Manage conferences available in ExpoCon."
          actions={
            <Button
              onClick={handleAddConference}
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Conference
            </Button>
          }
        />

        <DataTableToolbar
          search={{
            value: search,
            onChange: setSearch,
            placeholder: 'Search conferences...',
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

                case 'conferenceName-asc':
                  setSortBy('conferenceName')
                  setOrder('asc')
                  break

                case 'conferenceName-desc':
                  setSortBy('conferenceName')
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
                label: 'Conference Name (A-Z)',
                value: 'conferenceName-asc',
              },
              {
                label: 'Conference Name (Z-A)',
                value: 'conferenceName-desc',
              },
            ],
            placeholder: 'Sort by',
          }}
        />

        {conferences.length === 0 ? (
          <EmptyState
            title="No conferences found"
            description="Create your first conference to get started."
          />
        ) : (
          <>
            <DataTable
              columns={columns}
              data={conferences}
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

      <ConferenceDialog
        open={open}
        onOpenChange={(open) => {
          if (!isFormPending) {
            setOpen(open)

            if (!open) {
              setEditingConference(null)
            }
          }
        }}
        isEditing={Boolean(editingConference)}
        isPending={isFormPending}
      >
        <ConferenceForm
          defaultValues={formDefaultValues}
          conferenceTypes={conferenceTypes}
          conferenceSegments={conferenceSegments}
          entryTypes={entryTypes}
          states={states}
          venues={venues}
          companies={companies}
          associations={associations}
          existingLogo={editingConference?.uploadConferenceLogo}
          submitLabel={
            editingConference ? 'Update Conference' : 'Create Conference'
          }
          isPending={isFormPending}
          onSubmit={handleSubmit}
        />
      </ConferenceDialog>
    </>
  )
}
