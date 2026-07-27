'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, Pencil, Trash2, XCircle } from 'lucide-react'

import { ConfirmDialog } from '@/components/common/confirm-dialog'
import { RowActionItem } from '@/components/common/row-action-item'
import { RowActionsDropdown } from '@/components/common/row-actions-dropdown'

import { useUserRole } from '@/features/auth/store/auth.selectors'
import { UserRole } from '@/features/auth/types/auth.types'

import { useApproveVenue } from '../hooks/use-approve-venue'
import { useDeleteVenue } from '../hooks/use-delete-venue'
import { useRejectVenue } from '../hooks/use-reject-venue'

import { VenueStatus, type Venue } from '../types/venue.types'

interface VenueActionsProps {
  venue: Venue

  onEdit: (venue: Venue) => void
}

export function VenueActions({ venue, onEdit }: VenueActionsProps) {
  const role = useUserRole()

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [approveOpen, setApproveOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)

  const deleteMutation = useDeleteVenue()
  const approveMutation = useApproveVenue()
  const rejectMutation = useRejectVenue()

  const permissions = useMemo(() => {
    const isAdmin = role === UserRole.ADMIN
    const isStaff = role === UserRole.STAFF

    const isPending = venue.status === VenueStatus.PENDING
    const isRejected = venue.status === VenueStatus.REJECTED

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
  }, [role, venue.status])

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
              onClick={() => onEdit(venue)}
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
        title="Delete Venue"
        description={`Are you sure you want to delete "${venue.venueName}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        isPending={deleteMutation.isPending}
        onConfirm={async () => {
          await deleteMutation.mutateAsync(venue._id)
          setDeleteOpen(false)
        }}
      />

      <ConfirmDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title="Approve Venue"
        description={`Are you sure you want to approve "${venue.venueName}"?`}
        confirmText="Approve"
        confirmVariant="default"
        isPending={approveMutation.isPending}
        onConfirm={async () => {
          await approveMutation.mutateAsync(venue._id)
          setApproveOpen(false)
        }}
      />

      <ConfirmDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title="Reject Venue"
        description={`Are you sure you want to reject "${venue.venueName}"?`}
        confirmText="Reject"
        confirmVariant="destructive"
        isPending={rejectMutation.isPending}
        onConfirm={async () => {
          await rejectMutation.mutateAsync(venue._id)
          setRejectOpen(false)
        }}
      />
    </>
  )
}
