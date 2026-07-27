import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  InterestedAs,
  CreateInterestedAsPayload,
  UpdateInterestedAsPayload,
} from '@/features/admin/interest-types/type'

export const interestedAsConfig: MasterDataConfig<
  InterestedAs,
  CreateInterestedAsPayload,
  UpdateInterestedAsPayload,
  'interestedAsName'
> = {
  entity: {
    singular: 'Interested As',
    plural: 'Interested As',
  },

  api: {
    endpoint: '/api/interested-as',
    queryKey: 'interested-as',
  },

  field: {
    key: 'interestedAsName',
    label: 'Interested As',
    placeholder: 'Delegate',
  },
}
