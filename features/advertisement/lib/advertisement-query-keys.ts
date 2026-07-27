export const advertisementQueryKeys = {
  all: ['advertisements'] as const,

  lists: () => [...advertisementQueryKeys.all, 'list'] as const,

  list: (params?: Record<string, unknown>) =>
    [...advertisementQueryKeys.lists(), params] as const,

  details: () => [...advertisementQueryKeys.all, 'detail'] as const,

  detail: (id: string) => [...advertisementQueryKeys.details(), id] as const,
}
