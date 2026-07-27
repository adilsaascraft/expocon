export const venueQueryKeys = {
  all: ['venues'] as const,

  lists: () => [...venueQueryKeys.all, 'list'] as const,

  list: (params?: Record<string, unknown>) =>
    [...venueQueryKeys.lists(), params] as const,

  details: () => [...venueQueryKeys.all, 'detail'] as const,

  detail: (id: string) => [...venueQueryKeys.details(), id] as const,
}
