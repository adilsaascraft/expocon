export const contactQueryKeys = {
  all: ['contacts'] as const,

  lists: () => [...contactQueryKeys.all, 'list'] as const,

  list: (params?: Record<string, unknown>) =>
    [...contactQueryKeys.lists(), params] as const,

  details: () => [...contactQueryKeys.all, 'detail'] as const,

  detail: (id: string) => [...contactQueryKeys.details(), id] as const,
}
