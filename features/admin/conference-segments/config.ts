import type { MasterDataConfig } from '@/shared/master-data/config'

import type {
  ConferenceSegment,
  CreateConferenceSegmentPayload,
  UpdateConferenceSegmentPayload,
} from '@/features/admin/conference-segments/type'

export const conferenceSegmentConfig: MasterDataConfig<
  ConferenceSegment,
  CreateConferenceSegmentPayload,
  UpdateConferenceSegmentPayload,
  'conferenceSegmentName'
> = {
  entity: {
    singular: 'Conference Segment',
    plural: 'Conference Segments',
  },

  api: {
    endpoint: '/api/conference-segments',
    queryKey: 'conference-segments',
  },

  field: {
    key: 'conferenceSegmentName',
    label: 'Conference Segment',
    placeholder: 'Cardiology',
  },
}
