'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { Building2, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { DataTable } from '@/components/common/data-table/data-table'
import { DataTableToolbar } from '@/components/common/data-table/data-table-toolbar'
import { DataTablePagination } from '@/components/common/data-table/data-table-pagination'

import { EmptyState } from '@/components/common/empty-state'
import { EntityPageHeader } from '@/components/common/entity-page-header'
import EntitySkeleton from '@/components/common/entity-skeleton'
import { ErrorState } from '@/components/common/error-state'

import { useMasterDataList } from '@/shared/master-data/useMasterDataList'

import { associationTypeResource } from '@/features/association/resources/association-type.resource'
import { stateResource } from '@/features/association/resources/state.resource'

import { AssociationDialog } from '@/features/association/components/association-dialog'
import { AssociationForm } from '@/features/association/components/association-form'
import { AssociationColumns } from '@/features/association/components/association-columns'

import { useAssociations } from '@/features/association/hooks/use-associations'
import { useCreateAssociation } from '@/features/association/hooks/use-create-association'
import { useUpdateAssociation } from '@/features/association/hooks/use-update-association'

import type { Association } from '@/features/association/types/association.types'
import type { AssociationFormValues } from '@/features/association/schema/association.schema'

export default function AssociationsPage() {
  /* -------------------------------------------------------------------------- */
  /* Dialog                                                                     */
  /* -------------------------------------------------------------------------- */

  const [open, setOpen] = useState(false)

  const [editingAssociation, setEditingAssociation] =
    useState<Association | null>(null)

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

  const { data, isPending, isError, error, refetch } = useAssociations({
    page,
    limit: 10,
    search,
    sortBy,
    order,
  })

  const associations = data?.data ?? []

  const pagination = data?.pagination

  const { data: associationTypesData = [] } = useMasterDataList(
    associationTypeResource,
  )

  const { data: statesData = [] } = useMasterDataList(stateResource)

  /* -------------------------------------------------------------------------- */
  /* Mutations                                                                  */
  /* -------------------------------------------------------------------------- */

  const createAssociationMutation = useCreateAssociation()

  const updateAssociationMutation = useUpdateAssociation()

  /* -------------------------------------------------------------------------- */
  /* Dropdowns                                                                  */
  /* -------------------------------------------------------------------------- */

  const associationTypes = useMemo(
    () =>
      associationTypesData.map((item) => ({
        _id: item._id,
        label: item.associationTypeName,
      })),
    [associationTypesData],
  )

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
      AssociationColumns({
        onEdit: (association) => {
          setEditingAssociation(association)
          setOpen(true)
        },
      }),
    [],
  )

  /* -------------------------------------------------------------------------- */
  /* Form                                                                       */
  /* -------------------------------------------------------------------------- */

  const defaultValues: AssociationFormValues = {
    associationName: '',
    associationTypeId: '',
    stateId: '',
    city: '',
    address: '',
    website: '',
  }

  const formDefaultValues: AssociationFormValues = editingAssociation
    ? {
        associationName: editingAssociation.associationName,

        associationTypeId: editingAssociation.associationTypeId._id,

        stateId: editingAssociation.stateId._id,

        city: editingAssociation.city,

        address: editingAssociation.address,

        website: editingAssociation.website,
      }
    : defaultValues
  /* -------------------------------------------------------------------------- */
  /* Handlers                                                                   */
  /* -------------------------------------------------------------------------- */

  const handleAddAssociation = useCallback(() => {
    setEditingAssociation(null)
    setOpen(true)
  }, [])

  const handleSubmit = useCallback<SubmitHandler<AssociationFormValues>>(
    async (values) => {
      try {
        if (editingAssociation) {
          await updateAssociationMutation.mutateAsync({
            id: editingAssociation._id,
            payload: values,
          })
        } else {
          await createAssociationMutation.mutateAsync(values)
        }

        setEditingAssociation(null)
        setOpen(false)
      } catch {
        // handled by mutation hook
      }
    },
    [editingAssociation, createAssociationMutation, updateAssociationMutation],
  )

  const isFormPending =
    createAssociationMutation.isPending || updateAssociationMutation.isPending

  /* -------------------------------------------------------------------------- */
  /* Loading / Error                                                            */
  /* -------------------------------------------------------------------------- */

  if (isPending) {
    return <EntitySkeleton title="Associations" />
  }

  if (isError) {
    return <ErrorState error={error} retry={refetch} />
  }

  return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={<Building2 className="h-5 w-5 bg-primary" />}
          title="Associations"
          description="Manage associations available in ExpoCon."
          actions={
            <Button
              onClick={handleAddAssociation}
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Association
            </Button>
          }
        />

        <DataTableToolbar
          search={{
            value: search,
            onChange: setSearch,
            placeholder: 'Search associations...',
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

                case 'associationName-asc':
                  setSortBy('associationName')
                  setOrder('asc')
                  break

                case 'associationName-desc':
                  setSortBy('associationName')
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
                label: 'Association Name (A-Z)',
                value: 'associationName-asc',
              },
              {
                label: 'Association Name (Z-A)',
                value: 'associationName-desc',
              },
            ],
            placeholder: 'Sort by',
          }}
        />
        {associations.length === 0 ? (
          <EmptyState
            title="No associations found"
            description="Create your first association to get started."
          />
        ) : (
          <>
            <DataTable
              columns={columns}
              data={associations}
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

      <AssociationDialog
        open={open}
        onOpenChange={(open) => {
          if (!isFormPending) {
            setOpen(open)

            if (!open) {
              setEditingAssociation(null)
            }
          }
        }}
        isEditing={Boolean(editingAssociation)}
        isPending={isFormPending}
      >
        <AssociationForm
          defaultValues={formDefaultValues}
          associationTypes={associationTypes}
          states={states}
          submitLabel={
            editingAssociation ? 'Update Association' : 'Create Association'
          }
          isPending={isFormPending}
          onSubmit={handleSubmit}
        />
      </AssociationDialog>
    </>
  )
}