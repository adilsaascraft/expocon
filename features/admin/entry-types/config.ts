import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  EntryType,
  CreateEntryTypePayload,
  UpdateEntryTypePayload,
} from '@/features/admin/entry-types/type'

export const entryTypeConfig: MasterDataConfig<
  EntryType,
  CreateEntryTypePayload,
  UpdateEntryTypePayload,
  'entryTypeName'
> = {
  entity: {
    singular: 'Entry Type',
    plural: 'Entry Types',
  },

  api: {
    endpoint: '/api/entry-types',
    queryKey: 'entry-types',
  },

  field: {
    key: 'entryTypeName',
    label: 'Entry Type',
    placeholder: 'Paid Entry',
  },
}
