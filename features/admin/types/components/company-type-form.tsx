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

import {
  companyTypeSchema,
  type CompanyTypeFormValues,
} from '../schemas/company-type.schema'

interface CompanyTypeFormProps {
  /**
   * Initial values.
   * Used while editing.
   */
  defaultValues?: CompanyTypeFormValues

  /**
   * Loading state.
   */
  isPending?: boolean

  /**
   * Create / Update
   */
  submitLabel?: string

  /**
   * Submit callback.
   */
  onSubmit(values: CompanyTypeFormValues): Promise<void> | void
}

export function CompanyTypeForm({
  defaultValues,
  isPending = false,
  submitLabel = 'Create',
  onSubmit,
}: CompanyTypeFormProps) {
  const form = useForm<CompanyTypeFormValues>({
    resolver: zodResolver(companyTypeSchema),

    defaultValues: defaultValues ?? {
      companyTypeName: '',
    },
  })

  /**
   * Reset form whenever default values change.
   */
  useEffect(() => {
    form.reset(
      defaultValues ?? {
        companyTypeName: '',
      },
    )
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="companyTypeName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company Type</FormLabel>

              <FormControl>
                <Input
                  placeholder="Professional Conference Organiser (PCO)"
                  autoComplete="off"
                  disabled={isPending}
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full bg-accent-purple text-white hover:bg-accent-purple-hover" disabled={isPending}>
          {isPending ? 'Please wait...' : submitLabel}
        </Button>
      </form>
    </Form>
  )
}
