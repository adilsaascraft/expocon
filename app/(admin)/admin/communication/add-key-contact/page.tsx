'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { Contact, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { DataTable } from '@/components/common/data-table/data-table'
import { DataTablePagination } from '@/components/common/data-table/data-table-pagination'
import { DataTableToolbar } from '@/components/common/data-table/data-table-toolbar'

import { EmptyState } from '@/components/common/empty-state'
import { EntityPageHeader } from '@/components/common/entity-page-header'
import EntitySkeleton from '@/components/common/entity-skeleton'
import { ErrorState } from '@/components/common/error-state'

import { useMasterDataList } from '@/shared/master-data/useMasterDataList'

import { stateResource } from '@/features/key-contact/resources/state.resource'

import { ContactColumns } from '@/features/key-contact/components/contact-columns'
import { ContactDialog } from '@/features/key-contact/components/contact-dialog'
import { ContactForm } from '@/features/key-contact/components/contact-form'

import { useContacts } from '@/features/key-contact/hooks/use-contacts'
import { useCreateContact } from '@/features/key-contact/hooks/use-create-contact'
import { useUpdateContact } from '@/features/key-contact/hooks/use-update-contact'

import { useCompanies } from '@/features/company/hooks/use-companies'
import { useVenues } from '@/features/venue/hooks/use-venues'
import { useAssociations } from '@/features/association/hooks/use-associations'

import type { Contact as ContactType } from '@/features/key-contact/types/contact.types'

import type { ContactFormValues } from '@/features/key-contact/schema/contact.schema'

export default function ContactsPage() {
  /* -------------------------------------------------------------------------- */
  /* Dialog                                                                     */
  /* -------------------------------------------------------------------------- */

  const [open, setOpen] = useState(false)

  const [editingContact, setEditingContact] = useState<ContactType | null>(null)

  /* -------------------------------------------------------------------------- */
  /* Table State                                                                */
  /* -------------------------------------------------------------------------- */

  const [search, setSearch] = useState('')

  const [page, setPage] = useState(1)

  const [sortBy, setSortBy] = useState('createdAt')

  const [order, setOrder] = useState<'asc' | 'desc'>('desc')

  useEffect(() => {
    setPage(1)
  }, [search])

  useEffect(() => {
    setPage(1)
  }, [sortBy, order])

  /* -------------------------------------------------------------------------- */
  /* Queries                                                                    */
  /* -------------------------------------------------------------------------- */

  const { data, isPending, isError, error, refetch } = useContacts({
    page,
    limit: 10,
    search,
    sortBy,
    order,
  })

  const contacts = data?.data ?? []

  const pagination = data?.pagination

  /* -------------------------------------------------------------------------- */
  /* Lookup Data                                                                */
  /* -------------------------------------------------------------------------- */

  const { data: statesData = [] } = useMasterDataList(stateResource)

  const { data: companiesResponse } = useCompanies({
    page: 1,
    limit: 1000,
  })

  const { data: venuesResponse } = useVenues({
    page: 1,
    limit: 1000,
  })

  const { data: associationsResponse } = useAssociations({
    page: 1,
    limit: 1000,
  })

  /* -------------------------------------------------------------------------- */
  /* Mutations                                                                  */
  /* -------------------------------------------------------------------------- */

  const createContactMutation = useCreateContact()

  const updateContactMutation = useUpdateContact()

  /* -------------------------------------------------------------------------- */
  /* Dropdown Data                                                              */
  /* -------------------------------------------------------------------------- */

  const states = useMemo(
    () =>
      statesData.map((item) => ({
        _id: item._id,
        label: item.state,
      })),
    [statesData],
  )

  const companies = useMemo(
    () =>
      (companiesResponse?.data ?? []).map((item) => ({
        _id: item._id,
        label: item.companyName,
      })),
    [companiesResponse],
  )

  const venues = useMemo(
    () =>
      (venuesResponse?.data ?? []).map((item) => ({
        _id: item._id,
        label: item.venueName,
      })),
    [venuesResponse],
  )

  const associations = useMemo(
    () =>
      (associationsResponse?.data ?? []).map((item) => ({
        _id: item._id,
        label: item.associationName,
      })),
    [associationsResponse],
  )

  /* -------------------------------------------------------------------------- */
  /* Table                                                                      */
  /* -------------------------------------------------------------------------- */

  const columns = useMemo(
    () =>
      ContactColumns({
        onEdit: (contact) => {
          setEditingContact(contact)
          setOpen(true)
        },
      }),
    [],
  )

  /* -------------------------------------------------------------------------- */
  /* Form                                                                       */
  /* -------------------------------------------------------------------------- */

  const defaultValues: ContactFormValues = {
    fullName: '',

    email: '',

    mobile: '',

    stateId: '',

    companyId: '',

    venueId: '',

    associationId: '',
  }

  const formDefaultValues: ContactFormValues = editingContact
    ? {
        fullName: editingContact.fullName,

        email: editingContact.email,

        mobile: editingContact.mobile,

        stateId: editingContact.stateId?._id ?? '',

        companyId: editingContact.companyId?._id ?? '',

        venueId: editingContact.venueId?._id ?? '',

        associationId: editingContact.associationId?._id ?? '',
      }
    : defaultValues

  /* -------------------------------------------------------------------------- */
  /* Handlers                                                                   */
  /* -------------------------------------------------------------------------- */

  const handleAddContact = useCallback(() => {
    setEditingContact(null)

    setOpen(true)
  }, [])

  const handleSubmit = useCallback<SubmitHandler<ContactFormValues>>(
    async (values) => {
      try {
        if (editingContact) {
          await updateContactMutation.mutateAsync({
            id: editingContact._id,
            payload: values,
          })
        } else {
          await createContactMutation.mutateAsync(values)
        }

        setEditingContact(null)

        setOpen(false)
      } catch {
        // handled by mutation hook
      }
    },
    [editingContact, createContactMutation, updateContactMutation],
  )

  const isFormPending =
    createContactMutation.isPending || updateContactMutation.isPending

  /* -------------------------------------------------------------------------- */
  /* Loading / Error                                                            */
  /* -------------------------------------------------------------------------- */

  if (isPending) {
    return <EntitySkeleton title="Contacts" />
  }

  if (isError) {
    return <ErrorState error={error} retry={refetch} />
  }

  return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={<Contact className="h-5 w-5 bg-primary" />}
          title="Contacts"
          description="Manage contacts available in ExpoCon."
          actions={
            <Button
              onClick={handleAddContact}
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Contact
            </Button>
          }
        />

        <DataTableToolbar
          search={{
            value: search,
            onChange: setSearch,
            placeholder: 'Search contacts...',
          }}
          sort={{
            value: `${sortBy}-${order}`,
            onChange: (value) => {
              if (!value) return

              switch (value) {
                case 'createdAt-desc':
                  setSortBy('createdAt')
                  setOrder('desc')
                  break

                case 'createdAt-asc':
                  setSortBy('createdAt')
                  setOrder('asc')
                  break

                case 'fullName-asc':
                  setSortBy('fullName')
                  setOrder('asc')
                  break

                case 'fullName-desc':
                  setSortBy('fullName')
                  setOrder('desc')
                  break
              }
            },
            options: [
              {
                label: 'Latest',
                value: 'createdAt-desc',
              },
              {
                label: 'Oldest',
                value: 'createdAt-asc',
              },
              {
                label: 'Full Name (A-Z)',
                value: 'fullName-asc',
              },
              {
                label: 'Full Name (Z-A)',
                value: 'fullName-desc',
              },
            ],
            placeholder: 'Sort by',
          }}
        />

        {contacts.length === 0 ? (
          <EmptyState
            title="No contacts found"
            description="Create your first contact to get started."
          />
        ) : (
          <>
            <DataTable
              columns={columns}
              data={contacts}
              isLoading={isPending}
            />

            {pagination && (
              <DataTablePagination
                page={pagination.page}
                totalPages={pagination.totalPages}
                totalItems={pagination.total}
                pageSize={pagination.limit}
                onPageChange={setPage}
              />
            )}
          </>
        )}
      </div>

      <ContactDialog
        open={open}
        onOpenChange={(open) => {
          if (!isFormPending) {
            setOpen(open)

            if (!open) {
              setEditingContact(null)
            }
          }
        }}
        isEditing={Boolean(editingContact)}
        isPending={isFormPending}
      >
        <ContactForm
          defaultValues={formDefaultValues}
          states={states}
          companies={companies}
          venues={venues}
          associations={associations}
          submitLabel={editingContact ? 'Update Contact' : 'Create Contact'}
          isPending={isFormPending}
          onSubmit={handleSubmit}
        />
      </ContactDialog>
    </>
  )
}
