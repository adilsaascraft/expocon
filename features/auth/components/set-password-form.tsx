'use client'

import { toast } from 'sonner'

import { PasswordForm } from './password-form'

import { useSetPassword } from '../hooks/use-set-password'

interface SetPasswordFormProps {
  token: string
}

export function SetPasswordForm({ token }: SetPasswordFormProps) {
  const { mutateAsync, isPending } = useSetPassword()

  return (
    <PasswordForm
      title="Create Password"
      description="Create a password to activate your staff account."
      submitLabel="Create Password"
      submittingLabel="Creating Password..."
      successTitle="Account Activated"
      successDescription="Your account has been activated successfully. You can now sign in."
      isPending={isPending}
      onSubmit={async (password) => {
        const response = await mutateAsync({
          token,
          password,
        })

        toast.success(response.message)
      }}
    />
  )
}
