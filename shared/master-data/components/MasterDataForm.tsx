'use client'

import { useEffect } from 'react'
import type { Resolver } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  useForm,
  type DefaultValues,
  type FieldPath,
  type FieldValues,
  type SubmitHandler,
} from 'react-hook-form'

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

interface MasterDataFieldConfig<TFormValues extends FieldValues> {
  key: FieldPath<TFormValues>
  label: string
  placeholder: string
}

interface MasterDataFormProps<TFormValues extends FieldValues> {
  /**
   * Field configuration.
   */
  field: MasterDataFieldConfig<TFormValues>

  /**
   * Zod schema.
   */
  schema: z.ZodObject<z.ZodRawShape>

  /**
   * Default values.
   */
  defaultValues: DefaultValues<TFormValues>

  /**
   * Submit button text.
   */
  submitLabel: string

  /**
   * Loading state.
   */
  isPending?: boolean

  /**
   * Submit callback.
   */
  onSubmit: SubmitHandler<TFormValues>
}

export function MasterDataForm<TFormValues extends FieldValues>({
  field,
  schema,
  defaultValues,
  submitLabel,
  isPending = false,
  onSubmit,
}: MasterDataFormProps<TFormValues>) {
  
  const form = useForm<TFormValues>({
    resolver: zodResolver(schema) as Resolver<TFormValues>,
    defaultValues,
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name={field.key}
          render={({ field: inputField }) => (
            <FormItem>
              <FormLabel className='font-semibold text-md'>{field.label}</FormLabel>

              <FormControl>
                <Input
                  {...inputField}
                  autoFocus
                  autoComplete="off"
                  placeholder={field.placeholder}
                  disabled={isPending}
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
          {submitLabel}
        </Button>
      </form>
    </Form>
  )
}
