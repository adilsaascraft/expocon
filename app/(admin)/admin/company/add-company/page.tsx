'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { Building2, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { DataTable } from '@/components/common/data-table/data-table'
import { DataTableToolbar } from '@/components/common/data-table/data-table-toolbar'
import { DataTablePagination } from '@/components/common/data-table/data-table-pagination'

import { EmptyState } from '@/components/common/empty-state'
import { EntityPageHeader } from '@/components/common/entity-page-header'
import EntitySkeleton from '@/components/common/entity-skeleton'
import { ErrorState } from '@/components/common/error-state'

import { useMasterDataList } from '@/shared/master-data/useMasterDataList'

import { companyTypeResource } from '@/features/company/resources/company-type.resource'
import { stateResource } from '@/features/association/resources/state.resource'

import { CompanyDialog } from '@/features/company/components/company-dialog'
import { CompanyForm } from '@/features/company/components/company-form'
import { companyColumns } from '@/features/company/components/company-columns'

import { useCompanies } from '@/features/company/hooks/use-companies'
import { useCreateCompany } from '@/features/company/hooks/use-create-company'
import { useUpdateCompany } from '@/features/company/hooks/use-update-company'

import type { Company } from '@/features/company/types/company.types'
import type { CompanyFormValues } from '@/features/company/schema/company.schema'

export default function CompaniesPage() {
  /* -------------------------------------------------------------------------- */
  /* Dialog                                                                     */
  /* -------------------------------------------------------------------------- */

  const [open, setOpen] = useState(false)
  const [editingCompany, setEditingCompany] = useState<Company | null>(null)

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

  const { data, isPending, isError, error, refetch } = useCompanies({
    page,
    limit: 10,
    search,
    sortBy,
    order,
  })

  const companies = data?.data ?? []

  const pagination = data?.pagination

  const { data: companyTypesData = [] } = useMasterDataList(companyTypeResource)

  const { data: statesData = [] } = useMasterDataList(stateResource)

  /* -------------------------------------------------------------------------- */
  /* Mutations                                                                  */
  /* -------------------------------------------------------------------------- */

  const createCompanyMutation = useCreateCompany()

  const updateCompanyMutation = useUpdateCompany()

  /* -------------------------------------------------------------------------- */
  /* Dropdowns                                                                  */
  /* -------------------------------------------------------------------------- */

  const companyTypes = useMemo(
    () =>
      companyTypesData.map((item) => ({
        _id: item._id,
        label: item.companyTypeName,
      })),
    [companyTypesData],
  )

  const states = useMemo(
    () =>
      statesData.map((item) => ({
        _id: item._id,
        label: item.state,
      })),
    [statesData],
  )

  /* -------------------------------------------------------------------------- */
  /* Table                                                                      */
  /* -------------------------------------------------------------------------- */

  const columns = useMemo(
    () =>
      companyColumns({
        onEdit: (company) => {
          setEditingCompany(company)
          setOpen(true)
        },
      }),
    [],
  )

  /* -------------------------------------------------------------------------- */
  /* Form                                                                       */
  /* -------------------------------------------------------------------------- */

  const defaultValues: CompanyFormValues = {
    companyName: '',
    companyEmail: '',
    companyTypeId: '',
    stateId: '',
    city: '',
    address: '',
    website: '',
    featured: false,
    mapLink: '',
    phone: '',
    mobile: '',
    uploadLogo: null,
  }

  const formDefaultValues: CompanyFormValues = editingCompany
    ? {
        companyName: editingCompany.companyName,
        companyEmail: editingCompany.companyEmail,
        companyTypeId: editingCompany.companyTypeId._id,
        stateId: editingCompany.stateId._id,
        city: editingCompany.city,
        address: editingCompany.address,
        website: editingCompany.website,
        featured: editingCompany.featured,
        mapLink: editingCompany.mapLink ?? '',
        phone: editingCompany.phone ?? '',
        mobile: editingCompany.mobile ?? '',
        uploadLogo: null,
      }
    : defaultValues

  /* -------------------------------------------------------------------------- */
  /* Handlers                                                                   */
  /* -------------------------------------------------------------------------- */

  const handleAddCompany = useCallback(() => {
    setEditingCompany(null)
    setOpen(true)
  }, [])

  const handleSubmit = useCallback<SubmitHandler<CompanyFormValues>>(
    async (values) => {
      try {
        if (editingCompany) {
          await updateCompanyMutation.mutateAsync({
            id: editingCompany._id,
            payload: values,
          })
        } else {
          await createCompanyMutation.mutateAsync(values)
        }

        setEditingCompany(null)
        setOpen(false)
      } catch {
        // handled by mutation hook
      }
    },
    [editingCompany, createCompanyMutation, updateCompanyMutation],
  )

  const isFormPending =
    createCompanyMutation.isPending || updateCompanyMutation.isPending

  if (isPending) {
    return <EntitySkeleton title="Companies" />
  }

  if (isError) {
    return <ErrorState error={error} retry={refetch} />
  }

  return (
    <>
      <div className="space-y-6">
        <EntityPageHeader
          icon={<Building2 className="h-5 w-5 bg-primary" />}
          title="Companies"
          description="Manage companies available in ExpoCon."
          actions={
            <Button
              onClick={handleAddCompany}
              className="bg-accent-purple text-white hover:bg-accent-purple-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Company
            </Button>
          }
        />

        <DataTableToolbar
          search={{
            value: search,
            onChange: setSearch,
            placeholder: 'Search companies...',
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

                case 'companyName-asc':
                  setSortBy('companyName')
                  setOrder('asc')
                  break

                case 'companyName-desc':
                  setSortBy('companyName')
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
                label: 'Company Name (A-Z)',
                value: 'companyName-asc',
              },
              {
                label: 'Company Name (Z-A)',
                value: 'companyName-desc',
              },
            ],
            placeholder: 'Sort by',
          }}
        />

        {companies.length === 0 ? (
          <EmptyState
            title="No companies found"
            description="Create your first company to get started."
          />
        ) : (
          <>
            <DataTable
              columns={columns}
              data={companies}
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

      <CompanyDialog
        open={open}
        onOpenChange={(open) => {
          if (!isFormPending) {
            setOpen(open)

            if (!open) {
              setEditingCompany(null)
            }
          }
        }}
        isEditing={Boolean(editingCompany)}
        isPending={isFormPending}
      >
        <CompanyForm
          defaultValues={formDefaultValues}
          companyTypes={companyTypes}
          states={states}
          existingLogo={editingCompany?.uploadLogo}
          submitLabel={editingCompany ? 'Update Company' : 'Create Company'}
          isPending={isFormPending}
          onSubmit={handleSubmit}
        />
      </CompanyDialog>
    </>
  )
}
