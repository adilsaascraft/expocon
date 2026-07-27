'use client'

import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Resolver, SubmitHandler, useForm } from 'react-hook-form'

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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import {
  associationSchema,
  AssociationFormValues,
} from '../schema/association.schema'

interface SelectOption {
  _id: string
  label: string
}

interface AssociationFormProps {
  defaultValues: AssociationFormValues

  associationTypes: SelectOption[]

  states: SelectOption[]

  submitLabel: string

  isPending?: boolean

  onSubmit: SubmitHandler<AssociationFormValues>
}

export function AssociationForm({
  defaultValues,
  associationTypes,
  states,
  submitLabel,
  isPending = false,
  onSubmit,
}: AssociationFormProps) {
  const form = useForm<AssociationFormValues>({
    resolver: zodResolver(associationSchema) as Resolver<AssociationFormValues>,
    defaultValues,
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Association Name */}

          <FormField
            control={form.control}
            name="associationName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Association Name</FormLabel>

                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter association name"
                    disabled={isPending}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* Association Type */}

          <FormField
            control={form.control}
            name="associationTypeId"
            render={({ field }) => {
              const selectedAssociationType = associationTypes.find(
                (item) => item._id === field.value,
              )

              return (
                <FormItem>
                  <FormLabel>Association Type</FormLabel>

                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue>
                          {selectedAssociationType?.label ??
                            'Select association type'}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        {associationTypes.map((type) => (
                          <SelectItem key={type._id} value={type._id}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )
            }}
          />

          {/* State */}

          <FormField
            control={form.control}
            name="stateId"
            render={({ field }) => {
              const selectedState = states.find(
                (item) => item._id === field.value,
              )

              return (
                <FormItem>
                  <FormLabel>State</FormLabel>

                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue>
                          {selectedState?.label ?? 'Select state'}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state._id} value={state._id}>
                            {state.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )
            }}
          />

          {/* City */}

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>

                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter city"
                    disabled={isPending}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* Address */}

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Address</FormLabel>

                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter address"
                    disabled={isPending}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* Website */}

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website</FormLabel>

                <FormControl>
                  <Input
                    {...field}
                    placeholder="https://example.com"
                    disabled={isPending}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
        </div>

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
