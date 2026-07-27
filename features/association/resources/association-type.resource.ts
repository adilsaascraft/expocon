import { associationTypeConfig } from '@/features/admin/association-types/config'
import { createMasterDataResource } from '@/shared/master-data/createMasterDataResource'

export const associationTypeResource = createMasterDataResource(
  associationTypeConfig,
)
