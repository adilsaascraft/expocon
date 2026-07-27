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

import { eventTypeConfig } from '@/features/admin/event-types/config'
import { eventTypeResource } from '@/features/admin/event-types/resource'
import { eventTypeSchema } from '@/features/admin/event-types/schema'

import type {
  EventType,
  CreateEventTypePayload,
} from '@/features/admin/event-types/type'

export default function EventTypesPage() {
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
  } = useMasterDataList(eventTypeResource)

  const createMutation = useMasterDataCreate(eventTypeResource)

  const updateMutation = useMasterDataUpdate(eventTypeResource)

  const deleteMutation = useMasterDataDelete(eventTypeResource)

  /*
  ---------------------------------------------------------------------------
  State
  ---------------------------------------------------------------------------
  */

  const [dialogOpen, setDialogOpen] = useState(false)

  const [confirmOpen, setConfirmOpen] = useState(false)

  const [editing, setEditing] = useState<EventType | null>(null)

  const [deleting, setDeleting] = useState<EventType | null>(null)

  /*
  ---------------------------------------------------------------------------
  Columns
  ---------------------------------------------------------------------------
  */

  const columns = useMemo(
    () =>
      createMasterDataColumns<EventType, 'eventTypeName'>({
        header: eventTypeConfig.field.label,

        accessorKey: eventTypeConfig.field.key,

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
    return <EntitySkeleton title={eventTypeConfig.entity.plural} />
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
          Failed to load {eventTypeConfig.entity.plural.toLowerCase()}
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

  const handleSubmit = async (values: CreateEventTypePayload) => {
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
          title={eventTypeConfig.entity.plural}
          description="Manage event types used throughout ExpoCon."
          actions={
            <Button
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
              onClick={() => {
                setEditing(null)

                setDialogOpen(true)
              }}
            >
              <Plus className="h-4 w-4" />
              Add {eventTypeConfig.entity.singular}
            </Button>
          }
        />

        <DataTable columns={columns} data={data} />
      </div>

      <MasterDataDialog
        config={eventTypeConfig}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        isEditing={!!editing}
        isPending={createMutation.isPending || updateMutation.isPending}
      >
        <MasterDataForm
          field={eventTypeConfig.field}
          schema={eventTypeSchema}
          defaultValues={{
            eventTypeName: editing?.eventTypeName ?? '',
          }}
          submitLabel={editing ? 'Update' : 'Create'}
          isPending={createMutation.isPending || updateMutation.isPending}
          onSubmit={handleSubmit}
        />
      </MasterDataDialog>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={`Delete ${eventTypeConfig.entity.singular}`}
        description={`This action cannot be undone. This will permanently delete this ${eventTypeConfig.entity.singular.toLowerCase()}.`}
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
