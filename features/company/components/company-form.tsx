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

import { companySchema, CompanyFormValues } from '../schema/company.schema'
import { CompanyLogoUpload } from './CompanyLogoUpload'

interface SelectOption {
  _id: string
  label: string
}

interface CompanyFormProps {
  defaultValues: CompanyFormValues

  companyTypes: SelectOption[]

  states: SelectOption[]

  submitLabel: string

  isPending?: boolean

  existingLogo?: string | null

  onSubmit: SubmitHandler<CompanyFormValues>
}

export function CompanyForm({
  defaultValues,
  companyTypes,
  states,
  submitLabel,
  isPending = false,
  existingLogo,
  onSubmit,
}: CompanyFormProps) {
  const form = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema) as Resolver<CompanyFormValues>,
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
            {/* Company Name */}

            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Enter company name"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Company Email */}

            <FormField
              control={form.control}
              name="companyEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Email</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      placeholder="Enter company email"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Company Type */}

            <FormField
              control={form.control}
              name="companyTypeId"
              render={({ field }) => {
                const selectedCompanyType = companyTypes.find(
                  (item) => item._id === field.value,
                )

                return (
                  <FormItem>
                    <FormLabel>Company Type</FormLabel>

                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="h-10 w-full">
                          <SelectValue>
                            {selectedCompanyType?.label ??
                              'Select company type'}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          {companyTypes.map((type) => (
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

          {/* Right Column starts in Part 2 */}
          {/* ------------------------------------------------------------------ */}
          {/* Right Column                                                       */}
          {/* ------------------------------------------------------------------ */}

          <div className="space-y-5">
            {/* Featured */}

            <FormField
              control={form.control}
              name="featured"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-1">
                    <FormLabel>Featured Company</FormLabel>

                    <p className="text-sm text-muted-foreground">
                      Mark this company as featured.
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

            {/* Map Link */}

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
                      value={field.value ?? ''}
                      placeholder="Enter mobile number"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Company Logo */}

            <FormField
              control={form.control}
              name="uploadLogo"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <CompanyLogoUpload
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