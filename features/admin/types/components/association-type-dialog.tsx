'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import { AssociationTypeForm } from './association-type-form'

import type { AssociationType } from '../types/association-type.types'
import type { AssociationTypeFormValues } from '../schemas/association-type.schema'

import { useCreateAssociationType } from '../hooks/use-create-association-type'
import { useUpdateAssociationType } from '../hooks/use-update-association-type'

interface AssociationTypeDialogProps {
  open: boolean

  onOpenChange(open: boolean): void

  associationType?: AssociationType
}

export function AssociationTypeDialog({
  open,
  onOpenChange,
  associationType,
}: AssociationTypeDialogProps) {
  const createMutation = useCreateAssociationType()

  const updateMutation = useUpdateAssociationType()

  const isEditing = !!associationType

  const isPending = createMutation.isPending || updateMutation.isPending

  const handleSubmit = async (values: AssociationTypeFormValues) => {
    if (isEditing) {
      await updateMutation.mutateAsync({
        _id: associationType._id,
        associationTypeName: values.associationTypeName,
      })

      onOpenChange(false)

      return
    }

    await createMutation.mutateAsync(values)

    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isPending) return

        onOpenChange(nextOpen)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">
            {isEditing ? 'Update Association Type' : 'Add Association Type'}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? 'Update the association type information.'
              : 'Create a new association type.'}
          </DialogDescription>
        </DialogHeader>

        <AssociationTypeForm
          defaultValues={
            associationType && {
              associationTypeName: associationType.associationTypeName,
            }
          }
          submitLabel={isEditing ? 'Update' : 'Create'}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  )
}
