import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  AssociationType,
  CreateAssociationTypePayload,
  UpdateAssociationTypePayload,
} from '@/features/admin/association-types/type'

export const associationTypeConfig: MasterDataConfig<
  AssociationType,
  CreateAssociationTypePayload,
  UpdateAssociationTypePayload,
  'associationTypeName'
> = {
  entity: {
    singular: 'Association Type',
    plural: 'Association Types',
  },

  api: {
    endpoint: '/api/association-types',
    queryKey: 'association-types',
  },

  field: {
    key: 'associationTypeName',
    label: 'Association Type',
    placeholder: 'Medical Association',
  },
}
