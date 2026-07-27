import { conferenceSegmentConfig } from '@/features/admin/conference-segments/config'
import { createMasterDataResource } from '@/shared/master-data/createMasterDataResource'

export const conferenceSegmentResource = createMasterDataResource(
  conferenceSegmentConfig,
)
