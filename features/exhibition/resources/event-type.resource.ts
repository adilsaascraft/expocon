import { eventTypeConfig } from '@/features/admin/event-types/config'
import { createMasterDataResource } from '@/shared/master-data/createMasterDataResource'

export const eventTypeResource = createMasterDataResource(eventTypeConfig)
