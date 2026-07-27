export const associationQueryKeys = {
  all: ['associations'] as const,

  lists: () => [...associationQueryKeys.all, 'list'] as const,

  list: (params?: Record<string, unknown>) =>
    [...associationQueryKeys.lists(), params] as const,

  details: () => [...associationQueryKeys.all, 'detail'] as const,

  detail: (id: string) => [...associationQueryKeys.details(), id] as const,
}
