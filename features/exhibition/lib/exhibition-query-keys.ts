export const exhibitionQueryKeys = {
  all: ['exhibitions'] as const,

  lists: () => [...exhibitionQueryKeys.all, 'list'] as const,

  list: (params?: Record<string, unknown>) =>
    [...exhibitionQueryKeys.lists(), params] as const,

  details: () => [...exhibitionQueryKeys.all, 'detail'] as const,

  detail: (id: string) => [...exhibitionQueryKeys.details(), id] as const,
}
