'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, Pencil, Trash2, XCircle } from 'lucide-react'

import { RowActionsDropdown } from '@/components/common/row-actions-dropdown'
import { RowActionItem } from '@/components/common/row-action-item'
import { ConfirmDialog } from '@/components/common/confirm-dialog'

import { useUserRole } from '@/features/auth/store/auth.selectors'
import { UserRole } from '@/features/auth/types/auth.types'

import { useApproveCompany } from '../hooks/use-approve-company'
import { useDeleteCompany } from '../hooks/use-delete-company'
import { useRejectCompany } from '../hooks/use-reject-company'

import { CompanyStatus, type Company } from '../types/company.types'

interface CompanyActionsProps {
  company: Company

  onEdit: (company: Company) => void
}

export function CompanyActions({
  company,
  onEdit,
}: CompanyActionsProps) {
  const role = useUserRole()

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [approveOpen, setApproveOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)

  const deleteMutation = useDeleteCompany()
  const approveMutation = useApproveCompany()
  const rejectMutation = useRejectCompany()

  const permissions = useMemo(() => {
    const isAdmin = role === UserRole.ADMIN
    const isStaff = role === UserRole.STAFF

    const isPending = company.status === CompanyStatus.PENDING
    const isApproved = company.status === CompanyStatus.APPROVED
    const isRejected = company.status === CompanyStatus.REJECTED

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
  }, [role, company.status])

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
              onClick={() => onEdit(company)}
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

      {/* Confirmation dialogs continue in Part 2 */}
      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Company"
        description={`Are you sure you want to delete "${company.companyName}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        isPending={deleteMutation.isPending}
        onConfirm={async () => {
          await deleteMutation.mutateAsync(company._id)
          setDeleteOpen(false)
        }}
      />

      <ConfirmDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title="Approve Company"
        description={`Are you sure you want to approve "${company.companyName}"?`}
        confirmText="Approve"
        confirmVariant="default"
        isPending={approveMutation.isPending}
        onConfirm={async () => {
          await approveMutation.mutateAsync(company._id)
          setApproveOpen(false)
        }}
      />

      <ConfirmDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title="Reject Company"
        description={`Are you sure you want to reject "${company.companyName}"?`}
        confirmText="Reject"
        confirmVariant="destructive"
        isPending={rejectMutation.isPending}
        onConfirm={async () => {
          await rejectMutation.mutateAsync(company._id)
          setRejectOpen(false)
        }}
      />
    </>
  )
}