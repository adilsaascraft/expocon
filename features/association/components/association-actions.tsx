'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, Pencil, Trash2, XCircle } from 'lucide-react'

import { RowActionsDropdown } from '@/components/common/row-actions-dropdown'
import { RowActionItem } from '@/components/common/row-action-item'
import { ConfirmDialog } from '@/components/common/confirm-dialog'

import { useUserRole } from '@/features/auth/store/auth.selectors'
import { UserRole } from '@/features/auth/types/auth.types'

import { useApproveAssociation } from '../hooks/use-approve-association'
import { useDeleteAssociation } from '../hooks/use-delete-association'
import { useRejectAssociation } from '../hooks/use-reject-association'

import { AssociationStatus, type Association } from '../types/association.types'

interface AssociationActionsProps {
  association: Association

  onEdit: (association: Association) => void
}

export function AssociationActions({
  association,
  onEdit,
}: AssociationActionsProps) {
  const role = useUserRole()

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [approveOpen, setApproveOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)

  const deleteMutation = useDeleteAssociation()
  const approveMutation = useApproveAssociation()
  const rejectMutation = useRejectAssociation()

  const permissions = useMemo(() => {
    const isAdmin = role === UserRole.ADMIN
    const isStaff = role === UserRole.STAFF

    const isPending = association.status === AssociationStatus.PENDING
    const isApproved = association.status === AssociationStatus.APPROVED
    const isRejected = association.status === AssociationStatus.REJECTED

    if (isAdmin) {
      return {
        canEdit: true,
        canDelete: true,
        canApprove: isPending,
        canReject: isPending,
      }
    }

    if (isStaff) {
      return {
        canEdit: isPending || isRejected,
        canDelete: isPending || isRejected,
        canApprove: false,
        canReject: false,
      }
    }

    return {
      canEdit: false,
      canDelete: false,
      canApprove: false,
      canReject: false,
    }
  }, [role, association.status])

  const hasActions =
    permissions.canEdit ||
    permissions.canDelete ||
    permissions.canApprove ||
    permissions.canReject

  if (!hasActions) {
    return null
  }

  return (
    <>
      <RowActionsDropdown>
        <>
          {permissions.canEdit && (
            <RowActionItem
              icon={<Pencil className="h-4 w-4" />}
              onClick={() => onEdit(association)}
            >
              Edit
            </RowActionItem>
          )}

          {permissions.canApprove && (
            <RowActionItem
              icon={<CheckCircle2 className="h-4 w-4" />}
              onClick={() => setApproveOpen(true)}
            >
              Approve
            </RowActionItem>
          )}

          {permissions.canReject && (
            <RowActionItem
              icon={<XCircle className="h-4 w-4" />}
              onClick={() => setRejectOpen(true)}
            >
              Reject
            </RowActionItem>
          )}

          {permissions.canDelete && (
            <RowActionItem
              destructive
              icon={<Trash2 className="h-4 w-4" />}
              onClick={() => setDeleteOpen(true)}
            >
              Delete
            </RowActionItem>
          )}
        </>
      </RowActionsDropdown>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Association"
        description={`Are you sure you want to delete "${association.associationName}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        isPending={deleteMutation.isPending}
        onConfirm={async () => {
          await deleteMutation.mutateAsync(association._id)
          setDeleteOpen(false)
        }}
      />

      <ConfirmDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title="Approve Association"
        description={`Are you sure you want to approve "${association.associationName}"?`}
        confirmText="Approve"
        confirmVariant="default"
        isPending={approveMutation.isPending}
        onConfirm={async () => {
          await approveMutation.mutateAsync(association._id)
          setApproveOpen(false)
        }}
      />

      <ConfirmDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title="Reject Association"
        description={`Are you sure you want to reject "${association.associationName}"?`}
        confirmText="Reject"
        confirmVariant="destructive"
        isPending={rejectMutation.isPending}
        onConfirm={async () => {
          await rejectMutation.mutateAsync(association._id)
          setRejectOpen(false)
        }}
      />
    </>
  )
}
