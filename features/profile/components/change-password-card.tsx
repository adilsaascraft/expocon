'use client'

import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { Button } from '@/components/ui/button'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'

import { PasswordInput } from '@/features/auth/components/password-input'

import {
  fadeUp,
  hover,
} from '@/styles/animations'

import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from '../schema/change-password.schema'

import { useChangePassword } from '../hooks/use-change-password'


export function ChangePasswordCard() {
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),

    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },

    mode: 'onChange',
  })

  const { mutate, isPending } = useChangePassword()

  const onSubmit = (values: ChangePasswordFormValues) => {
    mutate(
      {
        currentPassword: values.currentPassword,

        newPassword: values.newPassword,
      },
      {
        onSuccess: () => {
          form.reset()
        },
      },
    )
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={hover.card}
    >
      <Card className='bg-secondary-dark text-background'>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-background" />
            Security
          </CardTitle>

          <CardDescription>
            Protect your account by updating your password regularly.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <PasswordInput
                        field={field}
                        disabled={isPending}
                        required
                        label="Current Password"
                        placeholder="Enter your current password"
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <PasswordInput
                        field={field}
                        disabled={isPending}
                        required
                        label="New Password"
                        placeholder="Enter your new password"
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <PasswordInput
                        field={field}
                        disabled={isPending}
                        required
                        label="Confirm Password"
                        placeholder="Confirm your password"
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />


              <div className="flex justify-center">
                <Button
                  type="submit"
                  className="h-10 w-full bg-accent-purple text-white transition-colors duration-200 hover:bg-accent-purple-hover max-w-xs"
                  disabled={
                    !form.formState.isDirty ||
                    !form.formState.isValid ||
                    isPending
                  }
                >
                  {isPending ? 'Updating Password...' : 'Update Password'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </motion.div>
  )
}