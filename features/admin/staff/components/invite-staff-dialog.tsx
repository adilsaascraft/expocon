'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

import { InviteStaffForm } from './invite-staff-form'

interface InviteStaffDialogProps {
  onInvited?: () => void
}

export function InviteStaffDialog({ onInvited }: InviteStaffDialogProps) {
  const [open, setOpen] = useState(false)

  const handleSuccess = () => {
    setOpen(false)
    onInvited?.()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
           <Button className="bg-accent-purple text-white hover:bg-accent-purple-hover">
            <Plus className="h-4 w-4" />
            Add Staff
          </Button>
        }
      />

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-center">
            Add Staff
          </DialogTitle>

          <DialogDescription>
            Add a staff member to help manage your organization's directory.
            They'll receive an email invitation to verify their account and set
            their password.
          </DialogDescription>
        </DialogHeader>

        <InviteStaffForm onSuccess={handleSuccess} />
      </DialogContent>
    </Dialog>
  )
}
