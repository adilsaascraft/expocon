export interface JobType {
  _id: string
  jobTypeName: string
  createdAt: string
  updatedAt: string
}

export type JobTypeListResponse = JobType[]

export interface CreateJobTypePayload {
  jobTypeName: string
}

export interface UpdateJobTypePayload {
  jobTypeName: string
}

export interface DeleteJobTypeParams {
  _id: string
}

export type JobTypeFormValues = CreateJobTypePayload | UpdateJobTypePayload
