import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  EventType,
  CreateEventTypePayload,
  UpdateEventTypePayload,
} from '@/features/admin/event-types/type'

export const eventTypeConfig: MasterDataConfig<
  EventType,
  CreateEventTypePayload,
  UpdateEventTypePayload,
  'eventTypeName'
> = {
  entity: {
    singular: 'Event Type',
    plural: 'Event Types',
  },

  api: {
    endpoint: '/api/event-types',
    queryKey: 'event-types',
  },

  field: {
    key: 'eventTypeName',
    label: 'Event Type',
    placeholder: 'Conference',
  },
}
