import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  JobType,
  CreateJobTypePayload,
  UpdateJobTypePayload,
} from '@/features/admin/job-types/type'

export const jobTypeConfig: MasterDataConfig<
  JobType,
  CreateJobTypePayload,
  UpdateJobTypePayload,
  'jobTypeName'
> = {
  entity: {
    singular: 'Job Type',
    plural: 'Job Types',
  },

  api: {
    endpoint: '/api/job-types',
    queryKey: 'job-types',
  },

  field: {
    key: 'jobTypeName',
    label: 'Job Type',
    placeholder: 'UI/UX Designer',
  },
}
