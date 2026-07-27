import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  ConferenceType,
  CreateConferenceTypePayload,
  UpdateConferenceTypePayload,
} from '@/features/admin/conference-types/type'

export const conferenceTypeConfig: MasterDataConfig<
  ConferenceType,
  CreateConferenceTypePayload,
  UpdateConferenceTypePayload,
  'conferenceTypeName'
> = {
  entity: {
    singular: 'Conference Type',
    plural: 'Conference Types',
  },

  api: {
    endpoint: '/api/conference-types',
    queryKey: 'conference-types',
  },

  field: {
    key: 'conferenceTypeName',
    label: 'Conference Type',
    placeholder: 'Medical Conference',
  },
}
