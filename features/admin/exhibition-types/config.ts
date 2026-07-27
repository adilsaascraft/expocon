import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  ExhibitionType,
  CreateExhibitionTypePayload,
  UpdateExhibitionTypePayload,
} from '@/features/admin/exhibition-types/type'

export const exhibitionTypeConfig: MasterDataConfig<
  ExhibitionType,
  CreateExhibitionTypePayload,
  UpdateExhibitionTypePayload,
  'exhibitionTypeName'
> = {
  entity: {
    singular: 'Exhibition Type',
    plural: 'Exhibition Types',
  },

  api: {
    endpoint: '/api/exhibition-types',
    queryKey: 'exhibition-types',
  },

  field: {
    key: 'exhibitionTypeName',
    label: 'Exhibition Type',
    placeholder: 'Trade Exhibition',
  },
}
