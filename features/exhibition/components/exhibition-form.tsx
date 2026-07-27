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
import { Textarea } from '@/components/ui/textarea'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import {
  exhibitionSchema,
  ExhibitionFormValues,
} from '../schema/exhibition.schema'

import { ImageUpload } from '@/features/exhibition/components/exhibition-logo-upload'
import { DatePicker } from '@/components/common/date-picker'
import { MonthYearField } from '@/components/common/month-year'

interface SelectOption {
  _id: string
  label: string
}

interface ExhibitionFormProps {
  defaultValues: ExhibitionFormValues

  eventTypes: SelectOption[]
  entryTypes: SelectOption[]

  states: SelectOption[]
  venues: SelectOption[]

  companies: SelectOption[]
  exhibitionTypes: SelectOption[]

  submitLabel: string

  isPending?: boolean

  existingLogo?: string | null

  onSubmit: SubmitHandler<ExhibitionFormValues>
}

export function ExhibitionForm({
  defaultValues,

  eventTypes,
  entryTypes,

  states,
  venues,

  companies,
  exhibitionTypes,

  submitLabel,

  isPending = false,

  existingLogo,

  onSubmit,
}: ExhibitionFormProps) {
  const form = useForm<ExhibitionFormValues>({
    resolver: zodResolver(exhibitionSchema) as Resolver<ExhibitionFormValues>,

    defaultValues,
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* ================================================================ */}
        {/* Basic Information                                                */}
        {/* ================================================================ */}

        <div className="rounded-xl border p-6">
          <h2 className="mb-6 text-lg font-semibold">Basic Information</h2>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Event Name */}

            <FormField
              control={form.control}
              name="eventName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Exhibition Name</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Enter exhibition name"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Event Short Name */}

            <FormField
              control={form.control}
              name="eventShortName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Exhibition Short Name</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Ex: IPE2026"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Event Type */}

            <FormField
              control={form.control}
              name="eventTypeId"
              render={({ field }) => {
                const selected = eventTypes.find(
                  (item) => item._id === field.value,
                )

                return (
                  <FormItem>
                    <FormLabel>Event Type</FormLabel>

                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={isPending}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {selected?.label ?? 'Select event type'}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          {eventTypes.map((item) => (
                            <SelectItem key={item._id} value={item._id}>
                              {item.label}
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

            {/* Entry Type */}

            <FormField
              control={form.control}
              name="entryTypeId"
              render={({ field }) => {
                const selected = entryTypes.find(
                  (item) => item._id === field.value,
                )

                return (
                  <FormItem>
                    <FormLabel>Entry Type</FormLabel>

                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={isPending}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {selected?.label ?? 'Select entry type'}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          {entryTypes.map((item) => (
                            <SelectItem key={item._id} value={item._id}>
                              {item.label}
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
        </div>

        {/* ================================================================ */}
        {/* Schedule                                                         */}
        {/* ================================================================ */}

        <div className="rounded-xl border p-6">
          <h2 className="mb-6 text-lg font-semibold">Schedule</h2>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Start Date */}

            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Date</FormLabel>

                  <FormControl>
                    <DatePicker
                      value={field.value}
                      onChange={field.onChange}
                      disabled={isPending}
                      placeholder="Select start date"
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* End Date */}

            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End Date</FormLabel>

                  <FormControl>
                    <DatePicker
                      value={field.value}
                      onChange={field.onChange}
                      disabled={isPending}
                      placeholder="Select end date"
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="mt-5">
            <MonthYearField
              control={form.control}
              monthName="month"
              yearName="year"
              required
              disabled={isPending}
              monthLabel="Month"
              yearLabel="Year"
              monthPlaceholder="Select month"
              yearPlaceholder="Select year"
              startYear={2020}
              endYear={2055}
            />
          </div>

          <div className="mt-5">
            {/* Frequency */}

            <FormField
              control={form.control}
              name="frequency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Frequency</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      placeholder="Annual, Monthly, Weekly..."
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* ================================================================ */}
        {/* Location                                                          */}
        {/* ================================================================ */}

        <div className="rounded-xl border p-6">
          <h2 className="mb-6 text-lg font-semibold">Location</h2>

          <div className="grid gap-5 md:grid-cols-2">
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
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={isPending}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {selected?.label ?? 'Select state'}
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
                        <SelectTrigger className="w-full">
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
        </div>

        {/* ================================================================ */}
        {/* Organization                                                      */}
        {/* ================================================================ */}

        <div className="rounded-xl border p-6">
          <h2 className="mb-6 text-lg font-semibold">Organization</h2>

          <div className="grid gap-5 md:grid-cols-2">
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
                        <SelectTrigger className="w-full">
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

            {/* Exhibition Type */}

            <FormField
              control={form.control}
              name="exhibitionTypeId"
              render={({ field }) => {
                const selected = exhibitionTypes.find(
                  (item) => item._id === field.value,
                )

                return (
                  <FormItem>
                    <FormLabel>Exhibition Type</FormLabel>

                    <FormControl>
                      <Select
                        value={field.value ?? ''}
                        onValueChange={field.onChange}
                        disabled={isPending}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {selected?.label ?? 'Select exhibition type'}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="">None</SelectItem>

                          {exhibitionTypes.map((type) => (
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
          </div>
        </div>

        {/* ================================================================ */}
        {/* Event Logo                                                        */}
        {/* ================================================================ */}

        <div className="rounded-xl border p-6">
          <h2 className="mb-6 text-lg font-semibold">Event Logo</h2>

          <FormField
            control={form.control}
            name="uploadEventLogo"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <ImageUpload
                    label="Event Logo"
                    uploadText="Upload Event Logo"
                    changeText="Change Event Logo"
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

        {/* ================================================================ */}
        {/* Description                                                       */}
        {/* ================================================================ */}

        <div className="rounded-xl border p-6">
          <h2 className="mb-6 text-lg font-semibold">Description</h2>

          <div className="space-y-5">
            {/* About Exhibition */}

            <FormField
              control={form.control}
              name="aboutExhibition"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>About Exhibition</FormLabel>

                  <FormControl>
                    <Textarea
                      {...field}
                      value={field.value ?? ''}
                      rows={5}
                      placeholder="Write a brief overview about the exhibition..."
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Exhibitor Profile */}

            <FormField
              control={form.control}
              name="exhibitorProfile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Exhibitor Profile</FormLabel>

                  <FormControl>
                    <Textarea
                      {...field}
                      value={field.value ?? ''}
                      rows={4}
                      placeholder="Describe exhibitor profile..."
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Visitor Profile */}

            <FormField
              control={form.control}
              name="visitorProfile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Visitor Profile</FormLabel>

                  <FormControl>
                    <Textarea
                      {...field}
                      value={field.value ?? ''}
                      rows={4}
                      placeholder="Describe visitor profile..."
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Speciality */}

            <FormField
              control={form.control}
              name="speciality"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Speciality</FormLabel>

                  <FormControl>
                    <Textarea
                      {...field}
                      value={field.value ?? ''}
                      rows={4}
                      placeholder="Describe exhibition speciality..."
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* ================================================================ */}
        {/* Submit                                                            */}
        {/* ================================================================ */}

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
