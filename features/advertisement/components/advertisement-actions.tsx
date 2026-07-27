'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, Pencil, Trash2, XCircle } from 'lucide-react'

import { ConfirmDialog } from '@/components/common/confirm-dialog'
import { RowActionItem } from '@/components/common/row-action-item'
import { RowActionsDropdown } from '@/components/common/row-actions-dropdown'

import { useUserRole } from '@/features/auth/store/auth.selectors'
import { UserRole } from '@/features/auth/types/auth.types'

import { useApproveAdvertisement } from '../hooks/use-approve-advertisement'
import { useDeleteAdvertisement } from '../hooks/use-delete-advertisement'
import { useRejectAdvertisement } from '../hooks/use-reject-advertisement'

import {
  AdvertisementStatus,
  type Advertisement,
} from '../types/advertisement.types'

interface AdvertisementActionsProps {
  advertisement: Advertisement

  onEdit: (advertisement: Advertisement) => void
}

export function AdvertisementActions({
  advertisement,
  onEdit,
}: AdvertisementActionsProps) {
  const role = useUserRole()

  const [deleteOpen, setDeleteOpen] = useState(false)

  const [approveOpen, setApproveOpen] = useState(false)

  const [rejectOpen, setRejectOpen] = useState(false)

  const deleteMutation = useDeleteAdvertisement()

  const approveMutation = useApproveAdvertisement()

  const rejectMutation = useRejectAdvertisement()

  const permissions = useMemo(() => {
    const isAdmin = role === UserRole.ADMIN

    const isStaff = role === UserRole.STAFF

    const isPending = advertisement.status === AdvertisementStatus.PENDING

    const isRejected = advertisement.status === AdvertisementStatus.REJECTED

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
  }, [role, advertisement.status])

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
              onClick={() => onEdit(advertisement)}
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
        title="Delete Advertisement"
        description={`Are you sure you want to delete this advertisement? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        isPending={deleteMutation.isPending}
        onConfirm={async () => {
          await deleteMutation.mutateAsync(advertisement._id)

          setDeleteOpen(false)
        }}
      />

      <ConfirmDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title="Approve Advertisement"
        description="Are you sure you want to approve this advertisement?"
        confirmText="Approve"
        confirmVariant="default"
        isPending={approveMutation.isPending}
        onConfirm={async () => {
          await approveMutation.mutateAsync(advertisement._id)

          setApproveOpen(false)
        }}
      />

      <ConfirmDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title="Reject Advertisement"
        description="Are you sure you want to reject this advertisement?"
        confirmText="Reject"
        confirmVariant="destructive"
        isPending={rejectMutation.isPending}
        onConfirm={async () => {
          await rejectMutation.mutateAsync(advertisement._id)

          setRejectOpen(false)
        }}
      />
    </>
  )
}
