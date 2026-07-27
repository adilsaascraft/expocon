import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  State,
  CreateStatePayload,
  UpdateStatePayload,
} from '@/features/admin/miscellaneous/states/type'

export const stateConfig: MasterDataConfig<
  State,
  CreateStatePayload,
  UpdateStatePayload,
  'state'
> = {
  entity: {
    singular: 'State',
    plural: 'States',
  },

  api: {
    endpoint: '/api/states',
    queryKey: 'states',
  },

  field: {
    key: 'state',
    label: 'State',
    placeholder: 'Uttar Pradesh',
  },
}
