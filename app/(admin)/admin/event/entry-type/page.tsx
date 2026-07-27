'use client'

import { useMemo, useState } from 'react'

import { CalendarDays, Plus } from 'lucide-react'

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

import { entryTypeConfig } from '@/features/admin/entry-types/config'
import { entryTypeResource } from '@/features/admin/entry-types/resource'
import { entryTypeSchema } from '@/features/admin/entry-types/schema'

import type {
  EntryType,
  CreateEntryTypePayload,
} from '@/features/admin/entry-types/type'

export default function EntryTypesPage() {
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
  } = useMasterDataList(entryTypeResource)

  const createMutation = useMasterDataCreate(entryTypeResource)

  const updateMutation = useMasterDataUpdate(entryTypeResource)

  const deleteMutation = useMasterDataDelete(entryTypeResource)

  /*
  ---------------------------------------------------------------------------
  State
  ---------------------------------------------------------------------------
  */

  const [dialogOpen, setDialogOpen] = useState(false)

  const [confirmOpen, setConfirmOpen] = useState(false)

  const [editing, setEditing] = useState<EntryType | null>(null)

  const [deleting, setDeleting] = useState<EntryType | null>(null)

  /*
  ---------------------------------------------------------------------------
  Columns
  ---------------------------------------------------------------------------
  */

  const columns = useMemo(
    () =>
      createMasterDataColumns<EntryType, 'entryTypeName'>({
        header: entryTypeConfig.field.label,

        accessorKey: entryTypeConfig.field.key,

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
    return <EntitySkeleton title={entryTypeConfig.entity.plural} />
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
          Failed to load {entryTypeConfig.entity.plural.toLowerCase()}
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

  const handleSubmit = async (values: CreateEntryTypePayload) => {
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
          icon={<CalendarDays className="h-5 w-5 text-primary" />}
          title={entryTypeConfig.entity.plural}
          description="Manage entry types used throughout ExpoCon."
          actions={
            <Button
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
              onClick={() => {
                setEditing(null)

                setDialogOpen(true)
              }}
            >
              <Plus className="h-4 w-4" />
              Add {entryTypeConfig.entity.singular}
            </Button>
          }
        />

        <DataTable columns={columns} data={data} />
      </div>

      <MasterDataDialog
        config={entryTypeConfig}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        isEditing={!!editing}
        isPending={createMutation.isPending || updateMutation.isPending}
      >
        <MasterDataForm
          field={entryTypeConfig.field}
          schema={entryTypeSchema}
          defaultValues={{
            entryTypeName: editing?.entryTypeName ?? '',
          }}
          submitLabel={editing ? 'Update' : 'Create'}
          isPending={createMutation.isPending || updateMutation.isPending}
          onSubmit={handleSubmit}
        />
      </MasterDataDialog>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={`Delete ${entryTypeConfig.entity.singular}`}
        description={`This action cannot be undone. This will permanently delete this ${entryTypeConfig.entity.singular.toLowerCase()}.`}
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
