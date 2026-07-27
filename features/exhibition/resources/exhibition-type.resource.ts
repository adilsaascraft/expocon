import { exhibitionTypeConfig } from '@/features/admin/exhibition-types/config'
import { createMasterDataResource } from '@/shared/master-data/createMasterDataResource'

export const exhibitionTypeResource =
  createMasterDataResource(exhibitionTypeConfig)
