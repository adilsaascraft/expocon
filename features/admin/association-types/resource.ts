import { createMasterDataResource } from '@/shared/master-data/createMasterDataResource'

import { associationTypeConfig } from './config'

export const associationTypeResource = createMasterDataResource(
  associationTypeConfig,
)
