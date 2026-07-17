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
  associationTypeSchema,
  type AssociationTypeFormValues,
} from '../schemas/association-type.schema'

interface AssociationTypeFormProps {
  defaultValues?: AssociationTypeFormValues

  isPending?: boolean

  submitLabel?: string

  onSubmit(values: AssociationTypeFormValues): Promise<void> | void
}

export function AssociationTypeForm({
  defaultValues,
  isPending = false,
  submitLabel = 'Create',
  onSubmit,
}: AssociationTypeFormProps) {
  const form = useForm<AssociationTypeFormValues>({
    resolver: zodResolver(associationTypeSchema),

    defaultValues: defaultValues ?? {
      associationTypeName: '',
    },
  })

  useEffect(() => {
    form.reset(
      defaultValues ?? {
        associationTypeName: '',
      }
    )
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="associationTypeName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Association Type</FormLabel>

              <FormControl>
                <Input
                  placeholder="Medical Association"
                  autoComplete="off"
                  disabled={isPending}
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full bg-accent-purple text-white hover:bg-accent-purple-hover"
          disabled={isPending}
        >
          {isPending ? 'Please wait...' : submitLabel}
        </Button>
      </form>
    </Form>
  )
}
