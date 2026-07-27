'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, Pencil, Trash2, XCircle } from 'lucide-react'

import { RowActionsDropdown } from '@/components/common/row-actions-dropdown'
import { RowActionItem } from '@/components/common/row-action-item'
import { ConfirmDialog } from '@/components/common/confirm-dialog'

import { useUserRole } from '@/features/auth/store/auth.selectors'
import { UserRole } from '@/features/auth/types/auth.types'

import { useApproveExhibition } from '../hooks/use-approve-exhibition'
import { useDeleteExhibition } from '../hooks/use-delete-exhibition'
import { useRejectExhibition } from '../hooks/use-reject-exhibition'

import { ExhibitionStatus, type Exhibition } from '../types/exhibition.types'

interface ExhibitionActionsProps {
  exhibition: Exhibition

  onEdit: (exhibition: Exhibition) => void
}

export function ExhibitionActions({
  exhibition,
  onEdit,
}: ExhibitionActionsProps) {
  const role = useUserRole()

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [approveOpen, setApproveOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)

  const deleteMutation = useDeleteExhibition()
  const approveMutation = useApproveExhibition()
  const rejectMutation = useRejectExhibition()

  const permissions = useMemo(() => {
    const isAdmin = role === UserRole.ADMIN
    const isStaff = role === UserRole.STAFF

    const isPending = exhibition.status === ExhibitionStatus.PENDING

    const isRejected = exhibition.status === ExhibitionStatus.REJECTED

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
  }, [role, exhibition.status])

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
              onClick={() => onEdit(exhibition)}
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
        title="Delete Exhibition"
        description={`Are you sure you want to delete "${exhibition.eventName}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        isPending={deleteMutation.isPending}
        onConfirm={async () => {
          await deleteMutation.mutateAsync(exhibition._id)
          setDeleteOpen(false)
        }}
      />

      <ConfirmDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title="Approve Exhibition"
        description={`Are you sure you want to approve "${exhibition.eventName}"?`}
        confirmText="Approve"
        confirmVariant="default"
        isPending={approveMutation.isPending}
        onConfirm={async () => {
          await approveMutation.mutateAsync(exhibition._id)
          setApproveOpen(false)
        }}
      />

      <ConfirmDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title="Reject Exhibition"
        description={`Are you sure you want to reject "${exhibition.eventName}"?`}
        confirmText="Reject"
        confirmVariant="destructive"
        isPending={rejectMutation.isPending}
        onConfirm={async () => {
          await rejectMutation.mutateAsync(exhibition._id)
          setRejectOpen(false)
        }}
      />
    </>
  )
}
