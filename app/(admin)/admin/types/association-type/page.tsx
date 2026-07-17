
'use client'

import { useMemo, useState } from 'react'
import { Building2, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { DataTable } from '@/components/common/data-table'
import { ConfirmDialog } from '@/components/common/confirm-dialog'
import { EntityPageHeader } from '@/components/common/entity-page-header'
import EntitySkeleton from '@/components/common/entity-skeleton'

import { AssociationTypeDialog } from '@/features/admin/types/components/association-type-dialog'
import { getAssociationTypeColumns } from '@/features/admin/types/components/association-type-columns'

import { useAssociationTypes } from '@/features/admin/types/hooks/use-association-types'
import { useDeleteAssociationType } from '@/features/admin/types/hooks/use-delete-association-type'

import type { AssociationType } from '@/features/admin/types/types/association-type.types'

/**
 * -----------------------------------------------------------------------------
 * Association Types Page
 * -----------------------------------------------------------------------------
 */

export default function AssociationTypesPage() {
  const {
    data: associationTypes = [],
    isPending,
    isError,
    error,
  } = useAssociationTypes()

  const deleteMutation = useDeleteAssociationType()

  /**
   * ---------------------------------------------------------------------------
   * Dialog State
   * ---------------------------------------------------------------------------
   */

  const [dialogOpen, setDialogOpen] = useState(false)

  const [confirmOpen, setConfirmOpen] = useState(false)

  const [editingAssociationType, setEditingAssociationType] =
    useState<AssociationType | null>(null)

  const [deletingAssociationType, setDeletingAssociationType] =
    useState<AssociationType | null>(null)

  /**
   * ---------------------------------------------------------------------------
   * Columns
   * ---------------------------------------------------------------------------
   */

  const columns = useMemo(
    () =>
      getAssociationTypeColumns({
        onEdit: (associationType) => {
          setEditingAssociationType(associationType)

          setDialogOpen(true)
        },

        onDelete: (associationType) => {
          setDeletingAssociationType(associationType)

          setConfirmOpen(true)
        },
      }),
    [],
  )

  /**
   * ---------------------------------------------------------------------------
   * Loading
   * ---------------------------------------------------------------------------
   */

  if (isPending) {
    return <EntitySkeleton title="Association Types" />
  }

  /**
   * ---------------------------------------------------------------------------
   * Error
   * ---------------------------------------------------------------------------
   */

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-8 text-center">
        <h2 className="text-lg font-semibold text-destructive">
          Failed to load association types
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {error instanceof Error ? error.message : 'Something went wrong.'}
        </p>
      </div>
    )
  }

  /**
   * ---------------------------------------------------------------------------
   * Render
   * ---------------------------------------------------------------------------
   */

  return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={<Building2 className="h-5 w-5 text-primary" />}
          title="Association Types"
          description="Manage association types used throughout ExpoCon."
          actions={
            <Button
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
              onClick={() => {
                setEditingAssociationType(null)

                setDialogOpen(true)
              }}
            >
              <Plus className="h-4 w-4" />
              Add Association Type
            </Button>
          }
        />

        <DataTable columns={columns} data={associationTypes} />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Create / Edit Dialog */}
      {/* ------------------------------------------------------------------ */}

      <AssociationTypeDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open)

          if (!open) {
            setEditingAssociationType(null)
          }
        }}
        associationType={editingAssociationType ?? undefined}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Delete Dialog */}
      {/* ------------------------------------------------------------------ */}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={(open) => {
          if (deleteMutation.isPending) return

          setConfirmOpen(open)

          if (!open) {
            setDeletingAssociationType(null)
          }
        }}
        title="Delete Association Type"
        description="This action cannot be undone. This will permanently delete the association type."
        confirmText="Delete"
        confirmVariant="destructive"
        isPending={deleteMutation.isPending}
        onConfirm={async () => {
          if (!deletingAssociationType) return

          await deleteMutation.mutateAsync({
            _id: deletingAssociationType._id,
          })

          setConfirmOpen(false)

          setDeletingAssociationType(null)
        }}
      />
    </>
  )
}
