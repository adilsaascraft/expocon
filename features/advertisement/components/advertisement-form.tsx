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

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import {
  advertisementSchema,
  AdvertisementFormValues,
} from '../schema/advertisement.schema'

import { AdvertisementLogoUpload } from './advertisement-logo'

interface SelectOption {
  _id: string
  label: string
}

interface AdvertisementFormProps {
  defaultValues: AdvertisementFormValues

  advertisementLocations: SelectOption[]

  submitLabel: string

  isPending?: boolean

  existingLogo?: string | null

  onSubmit: SubmitHandler<AdvertisementFormValues>
}

export function AdvertisementForm({
  defaultValues,
  advertisementLocations,
  submitLabel,
  isPending = false,
  existingLogo,
  onSubmit,
}: AdvertisementFormProps) {
  const form = useForm<AdvertisementFormValues>({
    resolver: zodResolver(
      advertisementSchema,
    ) as Resolver<AdvertisementFormValues>,
    defaultValues,
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-6">
          {/* Advertisement Location */}

          <FormField
            control={form.control}
            name="advertisementLocationId"
            render={({ field }) => {
              const selected = advertisementLocations.find(
                (item) => item._id === field.value,
              )

              return (
                <FormItem>
                  <FormLabel>Advertisement Location</FormLabel>

                  <FormControl>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={isPending}
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue>
                          {selected?.label ?? 'Select advertisement location'}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        {advertisementLocations.map((location) => (
                          <SelectItem key={location._id} value={location._id}>
                            {location.label}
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

          {/* Advertisement Logo */}

          <FormField
            control={form.control}
            name="uploadAdvertisementLogo"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <AdvertisementLogoUpload
                    value={field.value}
                    previewUrl={existingLogo}
                    disabled={isPending}
                    onChange={field.onChange}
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
