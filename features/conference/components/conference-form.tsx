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
  conferenceSchema,
  ConferenceFormValues,
} from '../schema/conference.schema'

import { ImageUpload } from '@/features/exhibition/components/exhibition-logo-upload'
import { DatePicker } from '@/components/common/date-picker'
import { MonthYearField } from '@/components/common/month-year'

interface SelectOption {
  _id: string
  label: string
}

interface ConferenceFormProps {
  defaultValues: ConferenceFormValues

  conferenceTypes: SelectOption[]
  conferenceSegments: SelectOption[]
  entryTypes: SelectOption[]

  states: SelectOption[]
  venues: SelectOption[]

  companies: SelectOption[]
  associations: SelectOption[]

  submitLabel: string

  isPending?: boolean

  existingLogo?: string | null

  onSubmit: SubmitHandler<ConferenceFormValues>
}

export function ConferenceForm({
  defaultValues,

  conferenceTypes,
  conferenceSegments,
  entryTypes,

  states,
  venues,

  companies,
  associations,

  submitLabel,

  isPending = false,

  existingLogo,

  onSubmit,
}: ConferenceFormProps) {
  const form = useForm<ConferenceFormValues>({
    resolver: zodResolver(conferenceSchema) as Resolver<ConferenceFormValues>,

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
            {/* Conference Name */}

            <FormField
              control={form.control}
              name="conferenceName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Conference Name</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Enter conference name"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Conference Short Name */}

            <FormField
              control={form.control}
              name="conferenceShortName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Conference Short Name</FormLabel>

                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Ex: ACVS2026"
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Conference Type */}

            <FormField
              control={form.control}
              name="conferenceTypeId"
              render={({ field }) => {
                const selected = conferenceTypes.find(
                  (item) => item._id === field.value,
                )

                return (
                  <FormItem>
                    <FormLabel>Conference Type</FormLabel>

                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={isPending}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {selected?.label ?? 'Select conference type'}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          {conferenceTypes.map((item) => (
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

            {/* Conference Segment */}

            <FormField
              control={form.control}
              name="conferenceSegmentId"
              render={({ field }) => {
                const selected = conferenceSegments.find(
                  (item) => item._id === field.value,
                )

                return (
                  <FormItem>
                    <FormLabel>Conference Segment</FormLabel>

                    <FormControl>
                      <Select
                        value={field.value ?? ''}
                        onValueChange={field.onChange}
                        disabled={isPending}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue>
                            {selected?.label ?? 'Select conference segment'}
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="">None</SelectItem>

                          {conferenceSegments.map((item) => (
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
                        <SelectTrigger className="w-full">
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
        </div>

        {/* ================================================================ */}
        {/* Conference Logo                                                   */}
        {/* ================================================================ */}

        <div className="rounded-xl border p-6">
          <h2 className="mb-6 text-lg font-semibold">Conference Logo</h2>

          <FormField
            control={form.control}
            name="uploadConferenceLogo"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <ImageUpload
                    label="Conference Logo"
                    uploadText="Upload Conference Logo"
                    changeText="Change Conference Logo"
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
            {/* Committee Member */}

            <FormField
              control={form.control}
              name="committeeMember"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Committee Member</FormLabel>

                  <FormControl>
                    <Textarea
                      {...field}
                      value={field.value ?? ''}
                      rows={5}
                      placeholder="Enter organizing committee members..."
                      disabled={isPending}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* About Conference */}

            <FormField
              control={form.control}
              name="aboutConference"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>About Conference</FormLabel>

                  <FormControl>
                    <Textarea
                      {...field}
                      value={field.value ?? ''}
                      rows={6}
                      placeholder="Write a brief overview about the conference..."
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
