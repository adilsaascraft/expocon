'use client'

import type { ReactNode } from 'react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

type DialogSize = 'sm' | 'md' | 'lg' | 'xl'

const dialogWidths: Record<DialogSize, string> = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
}

interface AdvertisementDialogProps {
  open: boolean

  onOpenChange: (open: boolean) => void

  isEditing?: boolean

  isPending?: boolean

  size?: DialogSize

  children: ReactNode
}

export function AdvertisementDialog({
  open,
  onOpenChange,
  isEditing = false,
  isPending = false,
  size = 'lg',
  children,
}: AdvertisementDialogProps) {
  const title = isEditing ? 'Edit Advertisement' : 'Add Advertisement'

  const description = isEditing
    ? 'Update the existing advertisement.'
    : 'Create a new advertisement for ExpoCon.'

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isPending) return

        onOpenChange(nextOpen)
      }}
    >
      <DialogContent
        showCloseButton={!isPending}
        className={`
          ${dialogWidths[size]}
          flex
          h-[90vh]
          max-h-[90vh]
          w-[95vw]
          flex-col
          overflow-hidden
          p-3
          sm:h-[80vh]
          sm:max-h-[80vh]
        `}
      >
        <DialogHeader className="border-b px-6 py-4">
          <DialogTitle className="text-center text-lg font-bold">
            {title}
          </DialogTitle>

          <DialogDescription className="text-center">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="custom-scroll flex-1 overflow-y-auto px-6 py-6">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  )
}
