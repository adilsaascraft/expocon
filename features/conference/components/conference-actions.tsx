'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, Pencil, Trash2, XCircle } from 'lucide-react'

import { RowActionsDropdown } from '@/components/common/row-actions-dropdown'
import { RowActionItem } from '@/components/common/row-action-item'
import { ConfirmDialog } from '@/components/common/confirm-dialog'

import { useUserRole } from '@/features/auth/store/auth.selectors'
import { UserRole } from '@/features/auth/types/auth.types'

import { useApproveConference } from '../hooks/use-approve-conference'
import { useDeleteConference } from '../hooks/use-delete-conference'
import { useRejectConference } from '../hooks/use-reject-conference'

import { ConferenceStatus, type Conference } from '../types/conference.types'

interface ConferenceActionsProps {
  conference: Conference

  onEdit: (conference: Conference) => void
}

export function ConferenceActions({
  conference,
  onEdit,
}: ConferenceActionsProps) {
  const role = useUserRole()

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [approveOpen, setApproveOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)

  const deleteMutation = useDeleteConference()
  const approveMutation = useApproveConference()
  const rejectMutation = useRejectConference()

  const permissions = useMemo(() => {
    const isAdmin = role === UserRole.ADMIN
    const isStaff = role === UserRole.STAFF

    const isPending = conference.status === ConferenceStatus.PENDING

    const isRejected = conference.status === ConferenceStatus.REJECTED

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
  }, [role, conference.status])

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
              onClick={() => onEdit(conference)}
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
        title="Delete Conference"
        description={`Are you sure you want to delete "${conference.conferenceName}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        isPending={deleteMutation.isPending}
        onConfirm={async () => {
          await deleteMutation.mutateAsync(conference._id)
          setDeleteOpen(false)
        }}
      />

      <ConfirmDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title="Approve Conference"
        description={`Are you sure you want to approve "${conference.conferenceName}"?`}
        confirmText="Approve"
        confirmVariant="default"
        isPending={approveMutation.isPending}
        onConfirm={async () => {
          await approveMutation.mutateAsync(conference._id)
          setApproveOpen(false)
        }}
      />

      <ConfirmDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title="Reject Conference"
        description={`Are you sure you want to reject "${conference.conferenceName}"?`}
        confirmText="Reject"
        confirmVariant="destructive"
        isPending={rejectMutation.isPending}
        onConfirm={async () => {
          await rejectMutation.mutateAsync(conference._id)
          setRejectOpen(false)
        }}
      />
    </>
  )
}
