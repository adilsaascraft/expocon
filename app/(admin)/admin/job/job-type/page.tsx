'use client'

import { useMemo, useState } from 'react'

import { BriefcaseBusiness, Plus } from 'lucide-react'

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

import { jobTypeConfig } from '@/features/admin/job-types/config'
import { jobTypeResource } from '@/features/admin/job-types/resource'
import { jobTypeSchema } from '@/features/admin/job-types/schema'

import type {
  JobType,
  CreateJobTypePayload,
} from '@/features/admin/job-types/type'

export default function JobTypesPage() {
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
  } = useMasterDataList(jobTypeResource)

  const createMutation = useMasterDataCreate(jobTypeResource)

  const updateMutation = useMasterDataUpdate(jobTypeResource)

  const deleteMutation = useMasterDataDelete(jobTypeResource)

  /*
  ---------------------------------------------------------------------------
  State
  ---------------------------------------------------------------------------
  */

  const [dialogOpen, setDialogOpen] = useState(false)

  const [confirmOpen, setConfirmOpen] = useState(false)

  const [editing, setEditing] = useState<JobType | null>(null)

  const [deleting, setDeleting] = useState<JobType | null>(null)

  /*
  ---------------------------------------------------------------------------
  Columns
  ---------------------------------------------------------------------------
  */

  const columns = useMemo(
    () =>
      createMasterDataColumns<JobType, 'jobTypeName'>({
        header: jobTypeConfig.field.label,

        accessorKey: jobTypeConfig.field.key,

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
    return <EntitySkeleton title={jobTypeConfig.entity.plural} />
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
          Failed to load {jobTypeConfig.entity.plural.toLowerCase()}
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

  const handleSubmit = async (values: CreateJobTypePayload) => {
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
          icon={<BriefcaseBusiness className="h-5 w-5 text-primary" />}
          title={jobTypeConfig.entity.plural}
          description="Manage job types used throughout ExpoCon."
          actions={
            <Button
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
              onClick={() => {
                setEditing(null)

                setDialogOpen(true)
              }}
            >
              <Plus className="h-4 w-4" />
              Add {jobTypeConfig.entity.singular}
            </Button>
          }
        />

        <DataTable columns={columns} data={data} />
      </div>

      <MasterDataDialog
        config={jobTypeConfig}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        isEditing={!!editing}
        isPending={createMutation.isPending || updateMutation.isPending}
      >
        <MasterDataForm
          field={jobTypeConfig.field}
          schema={jobTypeSchema}
          defaultValues={{
            jobTypeName: editing?.jobTypeName ?? '',
          }}
          submitLabel={editing ? 'Update' : 'Create'}
          isPending={createMutation.isPending || updateMutation.isPending}
          onSubmit={handleSubmit}
        />
      </MasterDataDialog>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={`Delete ${jobTypeConfig.entity.singular}`}
        description={`This action cannot be undone. This will permanently delete this ${jobTypeConfig.entity.singular.toLowerCase()}.`}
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
