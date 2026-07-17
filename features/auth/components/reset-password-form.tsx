'use client'

import { toast } from 'sonner'

import { PasswordForm } from './password-form'

import { useResetPassword } from '../hooks/use-reset-password'

import type { ResetPasswordRequest } from '../types/auth.types'

interface ResetPasswordFormProps {
  token: string
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const { mutateAsync, isPending } = useResetPassword()

  return (
    <PasswordForm
      title="Reset Password"
      description="Enter your new password below."
      submitLabel="Reset Password"
      submittingLabel="Resetting Password..."
      successTitle="Password Reset Successful"
      successDescription="Your password has been updated successfully. Please sign in using your new password."
      isPending={isPending}
      onSubmit={async (password) => {
        const payload: ResetPasswordRequest = {
          password,
        }

        const response = await mutateAsync({
          token,
          payload,
        })

        toast.success(response.message)
      }}
    />
  )
}
