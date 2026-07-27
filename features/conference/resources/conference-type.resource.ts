import { conferenceTypeConfig } from '@/features/admin/conference-types/config'
import { createMasterDataResource } from '@/shared/master-data/createMasterDataResource'

export const conferenceTypeResource =
  createMasterDataResource(conferenceTypeConfig)
