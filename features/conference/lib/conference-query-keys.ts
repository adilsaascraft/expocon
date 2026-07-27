export const conferenceQueryKeys = {
  all: ['conferences'] as const,

  lists: () => [...conferenceQueryKeys.all, 'list'] as const,

  list: (params?: Record<string, unknown>) =>
    [...conferenceQueryKeys.lists(), params] as const,

  details: () => [...conferenceQueryKeys.all, 'detail'] as const,

  detail: (id: string) => [...conferenceQueryKeys.details(), id] as const,
}
