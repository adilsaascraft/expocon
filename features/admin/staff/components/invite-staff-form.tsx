'use client'

import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

import { useInviteStaff } from '../hooks/use-invite-staff'
import {
  inviteStaffSchema,
  type InviteStaffFormValues,
} from '../schemas/invite-staff.schema'

interface InviteStaffFormProps {
  onSuccess?: () => void
}

export function InviteStaffForm({ onSuccess }: InviteStaffFormProps) {
  const inviteStaff = useInviteStaff()

  const form = useForm<InviteStaffFormValues>({
    resolver: zodResolver(inviteStaffSchema),
    defaultValues: {
      fullName: '',
      email: '',
      mobile: '',
    },
  })

  const onSubmit = (values: InviteStaffFormValues) => {
    inviteStaff.mutate(values)
  }

  useEffect(() => {
    if (!inviteStaff.isSuccess) return

    form.reset()

    onSuccess?.()
  }, [inviteStaff.isSuccess, form, onSuccess])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>

              <FormControl>
                <Input
                  placeholder="Rahul Sharma"
                  autoComplete="name"
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>

              <FormControl>
                <Input
                  type="email"
                  placeholder="rahul@example.com"
                  autoComplete="email"
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="mobile"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mobile Number</FormLabel>

              <FormControl>
                <Input
                  type="tel"
                  inputMode="numeric"
                  placeholder="9876543210"
                  autoComplete="tel"
                  maxLength={10}
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-10 bg-accent-purple text-white hover:bg-accent-purple-hover"
          disabled={inviteStaff.isPending}
        >
          {inviteStaff.isPending ? 'Adding Staff...' : 'Add Staff'}
        </Button>
      </form>
    </Form>
  )
}
