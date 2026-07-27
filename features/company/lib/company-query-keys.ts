export const companyQueryKeys = {
  all: ['companies'] as const,

  lists: () => [...companyQueryKeys.all, 'list'] as const,

  list: (params?: Record<string, unknown>) =>
    [...companyQueryKeys.lists(), params] as const,

  details: () => [...companyQueryKeys.all, 'detail'] as const,

  detail: (id: string) => [...companyQueryKeys.details(), id] as const,
}
