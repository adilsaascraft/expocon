import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  AdvertisementLocation,
  CreateAdvertisementLocationPayload,
  UpdateAdvertisementLocationPayload,
} from '@/features/admin/advertisement-locations/type'

export const advertisementLocationConfig: MasterDataConfig<
  AdvertisementLocation,
  CreateAdvertisementLocationPayload,
  UpdateAdvertisementLocationPayload,
  'advertisementLocationName'
> = {
  entity: {
    singular: 'Advertisement Location',
    plural: 'Advertisement Locations',
  },

  api: {
    endpoint: '/api/advertisement-locations',
    queryKey: 'advertisement-locations',
  },

  field: {
    key: 'advertisementLocationName',
    label: 'Advertisement Location',
    placeholder: 'Homepage Banner',
  },
}
