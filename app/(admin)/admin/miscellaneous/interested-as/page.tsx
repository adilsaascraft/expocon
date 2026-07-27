'use client'

import { useMemo, useState } from 'react'

import { Building2, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { ConfirmDialog } from '@/components/common/confirm-dialog'
import { DataTable } from '@/components/common/data-table/data-table'
import { EntityPageHeader } from '@/components/common/entity-page-header'
import EntitySkeleton from '@/components/common/entity-skeleton'

import { MasterDataDialog } from '@/shared/master-data/components/MasterDataDialog'
import { MasterDataForm } from '@/shared/master-data/components/MasterDataForm'

import { createMasterDataColumns } from '@/shared/master-data/components/MasterDataColumns'

import { useMasterDataCreate } from '@/shared/master-data/useMasterDataCreate'
import { useMasterDataDelete } from '@/shared/master-data/useMasterDataDelete'
import { useMasterDataList } from '@/shared/master-data/useMasterDataList'
import { useMasterDataUpdate } from '@/shared/master-data/useMasterDataUpdate'

import { interestedAsConfig } from '@/features/admin/interest-types/config'
import { interestedAsResource } from '@/features/admin/interest-types/resource'
import { interestedAsSchema } from '@/features/admin/interest-types/schema'

import type {
  InterestedAs,
  CreateInterestedAsPayload,
} from '@/features/admin/interest-types/type'

export default function CompanyTypesPage() {
  /*
  ---------------------------------------------------------------------------
  Queries
  ---------------------------------------------------------------------------
  */

  const {
    data = [],
    isPending,
    isError,
    error,
  } = useMasterDataList(interestedAsResource)

  const createMutation = useMasterDataCreate(interestedAsResource)

  const updateMutation = useMasterDataUpdate(interestedAsResource)

  const deleteMutation = useMasterDataDelete(interestedAsResource)

  /*
  ---------------------------------------------------------------------------
  State
  ---------------------------------------------------------------------------
  */

  const [dialogOpen, setDialogOpen] = useState(false)

  const [confirmOpen, setConfirmOpen] = useState(false)

const [editing, setEditing] = useState<InterestedAs | null>(null)

const [deleting, setDeleting] = useState<InterestedAs | null>(null)

  /*
  ---------------------------------------------------------------------------
  Columns
  ---------------------------------------------------------------------------
  */

  const columns = useMemo(
    () =>
      createMasterDataColumns<InterestedAs, 'interestedAsName'>({
        header: interestedAsConfig.field.label,
        accessorKey: interestedAsConfig.field.key,

        onEdit: (entity) => {
          setEditing(entity)

          setDialogOpen(true)
        },

        onDelete: (entity) => {
          setDeleting(entity)

          setConfirmOpen(true)
        },
      }),
    [],
  )

  /*
  ---------------------------------------------------------------------------
  Loading
  ---------------------------------------------------------------------------
  */

  if (isPending) {
    <EntitySkeleton title={interestedAsConfig.entity.plural} />
  }

  /*
  ---------------------------------------------------------------------------
  Error
  ---------------------------------------------------------------------------
  */

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-8 text-center">
        <h2 className="text-lg font-semibold text-destructive">
          Failed to load {interestedAsConfig.entity.plural.toLowerCase()}
        </h2>

        <p className="mt-2 text-muted-foreground">
          {error instanceof Error ? error.message : 'Something went wrong.'}
        </p>
      </div>
    )
  }

  /*
  ---------------------------------------------------------------------------
  Submit
  ---------------------------------------------------------------------------
  */

  const handleSubmit = async (
  values: CreateInterestedAsPayload,
) => {
    if (editing) {
      await updateMutation.mutateAsync({
        _id: editing._id,
        payload: values,
      })
    } else {
      await createMutation.mutateAsync(values)
    }

    setDialogOpen(false)

    setEditing(null)
  }

  /*
  ---------------------------------------------------------------------------
  Render
  ---------------------------------------------------------------------------
  */

  return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={<Building2 className="h-5 w-5 text-primary" />}
          title={interestedAsConfig.entity.plural}
          description="Manage interest types used throughout ExpoCon."
          actions={
            <Button
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
              onClick={() => {
                setEditing(null)

                setDialogOpen(true)
              }}
            >
              <Plus className="h-4 w-4" />
              Add {interestedAsConfig.entity.singular}
            </Button>
          }
        />

        <DataTable columns={columns} data={data} />
      </div>

      <MasterDataDialog
        config={interestedAsConfig}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        isEditing={!!editing}
        isPending={createMutation.isPending || updateMutation.isPending}
      >
        <MasterDataForm
          field={interestedAsConfig.field}
          schema={interestedAsSchema}
          defaultValues={{
            interestedAsName: editing?.interestedAsName ?? '',
          }}
          submitLabel={editing ? 'Update' : 'Create'}
          isPending={createMutation.isPending || updateMutation.isPending}
          onSubmit={handleSubmit}
        />
      </MasterDataDialog>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={`Delete ${interestedAsConfig.entity.singular}`}
        description={`This action cannot be undone. This will permanently delete this ${interestedAsConfig.entity.singular.toLowerCase()}.`}
        confirmText="Delete"
        confirmVariant="destructive"
        isPending={deleteMutation.isPending}
        onConfirm={async () => {
          if (!deleting) return

          await deleteMutation.mutateAsync({
            _id: deleting._id,
          })

          setConfirmOpen(false)

          setDeleting(null)
        }}
      />
    </>
  )
}
