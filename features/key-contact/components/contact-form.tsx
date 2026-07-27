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

import { contactSchema, ContactFormValues } from '../schema/contact.schema'

interface SelectOption {
  _id: string
  label: string
}

interface ContactFormProps {
  defaultValues: ContactFormValues

  states: SelectOption[]

  companies: SelectOption[]

  venues: SelectOption[]

  associations: SelectOption[]

  submitLabel: string

  isPending?: boolean

  onSubmit: SubmitHandler<ContactFormValues>
}

export function ContactForm({
  defaultValues,
  states,
  companies,
  venues,
  associations,
  submitLabel,
  isPending = false,
  onSubmit,
}: ContactFormProps) {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema) as Resolver<ContactFormValues>,
    defaultValues,
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Full Name */}

          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>

                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter full name"
                    disabled={isPending}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email */}

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>

                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="Enter email"
                    disabled={isPending}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* Mobile */}

          <FormField
            control={form.control}
            name="mobile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mobile</FormLabel>

                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter mobile number"
                    disabled={isPending}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* State */}

          <FormField
            control={form.control}
            name="stateId"
            render={({ field }) => {
              const selected = states.find((item) => item._id === field.value)

              return (
                <FormItem>
                  <FormLabel>State</FormLabel>

                  <FormControl>
                    <Select
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                      disabled={isPending}
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue>
                          {selected?.label ?? 'Select state'}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="">None</SelectItem>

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

          {/* Company */}

          <FormField
            control={form.control}
            name="companyId"
            render={({ field }) => {
              const selected = companies.find(
                (item) => item._id === field.value,
              )

              return (
                <FormItem>
                  <FormLabel>Company</FormLabel>

                  <FormControl>
                    <Select
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                      disabled={isPending}
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue>
                          {selected?.label ?? 'Select company'}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="">None</SelectItem>

                        {companies.map((company) => (
                          <SelectItem key={company._id} value={company._id}>
                            {company.label}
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

          {/* Venue */}

          <FormField
            control={form.control}
            name="venueId"
            render={({ field }) => {
              const selected = venues.find((item) => item._id === field.value)

              return (
                <FormItem>
                  <FormLabel>Venue</FormLabel>

                  <FormControl>
                    <Select
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                      disabled={isPending}
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue>
                          {selected?.label ?? 'Select venue'}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="">None</SelectItem>

                        {venues.map((venue) => (
                          <SelectItem key={venue._id} value={venue._id}>
                            {venue.label}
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

          {/* Association */}

          <FormField
            control={form.control}
            name="associationId"
            render={({ field }) => {
              const selected = associations.find(
                (item) => item._id === field.value,
              )

              return (
                <FormItem>
                  <FormLabel>Association</FormLabel>

                  <FormControl>
                    <Select
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                      disabled={isPending}
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue>
                          {selected?.label ?? 'Select association'}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="">None</SelectItem>

                        {associations.map((association) => (
                          <SelectItem
                            key={association._id}
                            value={association._id}
                          >
                            {association.label}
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
