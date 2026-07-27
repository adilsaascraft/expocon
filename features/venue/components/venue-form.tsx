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
import { Switch } from '@/components/ui/switch'

import { venueSchema, VenueFormValues } from '../schema/venue.schema'
import { FileUpload } from './file-upload'

interface SelectOption {
  _id: string
  label: string
}

interface VenueFormProps {
  defaultValues: VenueFormValues

  states: SelectOption[]

  submitLabel: string

  isPending?: boolean

  existingVenuePhoto?: string | null

  existingVenueLayout?: string | null

  onSubmit: SubmitHandler<VenueFormValues>
}

export function VenueForm({
  defaultValues,
  states,
  submitLabel,
  isPending = false,
  existingVenuePhoto,
  existingVenueLayout,
  onSubmit,
}: VenueFormProps) {
  const form = useForm<VenueFormValues>({
    resolver: zodResolver(venueSchema) as Resolver<VenueFormValues>,
    defaultValues,
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* ------------------------------------------------------------------ */}
          {/* Left Column                                                        */}
          {/* ------------------------------------------------------------------ */}

          <div className="space-y-5">
            {/* Venue Name */}

            <FormField
              control={form.control}
              name="venueName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Venue Name</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Enter venue name"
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
                const selectedState = states.find(
                  (item) => item._id === field.value,
                )

                return (
                  <FormItem>
                    <FormLabel>State</FormLabel>

                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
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

          {/* ------------------------------------------------------------------ */}
          {/* Right Column                                                       */}
          {/* Continue in Part 2... */}

          <div className="space-y-5">
            {/* Featured */}

            <FormField
              control={form.control}
              name="featured"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-1">
                    <FormLabel>Featured Venue</FormLabel>

                    <p className="text-sm text-muted-foreground">
                      Mark this venue as featured.
                    </p>
                  </div>

                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isPending}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {/* Google Map */}

            <FormField
              control={form.control}
              name="mapLink"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Google Map Link</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      placeholder="https://maps.google.com/..."
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Phone */}

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      placeholder="Enter phone number"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Venue Photo */}

            <FormField
              control={form.control}
              name="uploadVenuePhoto"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <FileUpload
                      type="image"
                      label="Venue Photo"
                      value={field.value}
                      previewUrl={existingVenuePhoto}
                      required
                      disabled={isPending}
                      onChange={field.onChange}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Venue Layout */}

            <FormField
              control={form.control}
              name="uploadVenueLayout"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <FileUpload
                      type="pdf"
                      label="Venue Layout"
                      value={field.value}
                      previewUrl={existingVenueLayout}
                      disabled={isPending}
                      onChange={field.onChange}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Submit */}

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