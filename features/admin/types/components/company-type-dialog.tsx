'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import { CompanyTypeForm } from './company-type-form'

import type { CompanyType } from '../types/company-type.types'
import type { CompanyTypeFormValues } from '../schemas/company-type.schema'

import { useCreateCompanyType } from '../hooks/use-create-company-type'
import { useUpdateCompanyType } from '../hooks/use-update-company-type'

interface CompanyTypeDialogProps {
  /**
   * Controls dialog visibility.
   */
  open: boolean

  /**
   * Dialog state change.
   */
  onOpenChange(open: boolean): void

  /**
   * Editing entity.
   *
   * Undefined = Create
   */
  companyType?: CompanyType
}

export function CompanyTypeDialog({
  open,
  onOpenChange,
  companyType,
}: CompanyTypeDialogProps) {
  const createMutation = useCreateCompanyType()

  const updateMutation = useUpdateCompanyType()

  const isEditing = !!companyType

  const isPending = createMutation.isPending || updateMutation.isPending

  const handleSubmit = async (values: CompanyTypeFormValues) => {
    if (isEditing) {
      await updateMutation.mutateAsync({
        _id: companyType._id,
        companyTypeName: values.companyTypeName,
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
          <DialogTitle className={'font-bold text-lg'}>
            {isEditing ? 'Update Company Type' : 'Add Company Type'}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? 'Update the company type information.'
              : 'Create a new company type.'}
          </DialogDescription>
        </DialogHeader>

        <CompanyTypeForm
          defaultValues={
            companyType && {
              companyTypeName: companyType.companyTypeName,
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
