import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  CompanyType,
  CreateCompanyTypePayload,
  UpdateCompanyTypePayload,
} from '@/features/admin/company-types/type'

export const companyTypeConfig: MasterDataConfig<
  CompanyType,
  CreateCompanyTypePayload,
  UpdateCompanyTypePayload,
  'companyTypeName'
> = {
  entity: {
    singular: 'Company Type',
    plural: 'Company Types',
  },

  api: {
    endpoint: '/api/company-types',
    queryKey: 'company-types',
  },

  field: {
    key: 'companyTypeName',
    label: 'Company Type',
    placeholder: 'Professional Conference Organiser (PCO)',
  },
}
