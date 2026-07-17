'use client'

import type { ReactNode } from 'react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import type { MasterDataConfig } from '../config'
import type { AnyRecord, MasterDataEntity } from '../types'

type DialogSize = 'sm' | 'md' | 'lg' | 'xl'

const dialogWidths: Record<DialogSize, string> = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
}

interface MasterDataDialogProps<
  TEntity extends MasterDataEntity,
  TCreatePayload extends AnyRecord,
  TUpdatePayload extends AnyRecord,
  TFieldKey extends keyof TCreatePayload,
> {
  /**
   * Master Data configuration.
   */
  config: MasterDataConfig<TEntity, TCreatePayload, TUpdatePayload, TFieldKey>

  /**
   * Dialog state.
   */
  open: boolean

  /**
   * Open state callback.
   */
  onOpenChange: (open: boolean) => void

  /**
   * Editing mode.
   */
  isEditing?: boolean

  /**
   * Optional description.
   */
  description?: string

  /**
   * Disable dialog while saving.
   */
  isPending?: boolean

  /**
   * Dialog width.
   */
  size?: DialogSize

  /**
   * Dialog body.
   */
  children: ReactNode
}

export function MasterDataDialog<
  TEntity extends MasterDataEntity,
  TCreatePayload extends AnyRecord,
  TUpdatePayload extends AnyRecord,
  TFieldKey extends keyof TCreatePayload,
>({
  config,
  open,
  onOpenChange,
  isEditing = false,
  description,
  isPending = false,
  size = 'md',
  children,
}: MasterDataDialogProps<TEntity, TCreatePayload, TUpdatePayload, TFieldKey>) {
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
        className={dialogWidths[size]}
      >
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? `Edit ${config.entity.singular}`
              : `Add ${config.entity.singular}`}
          </DialogTitle>

          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        {children}
      </DialogContent>
    </Dialog>
  )
}
