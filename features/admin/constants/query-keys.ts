export const adminKeys = {
  all: ['admin'] as const,

  users: () => [...adminKeys.all, 'users'] as const,

  staff: () => [...adminKeys.all, 'users', 'staff'] as const,

  staffDetail: (id: string) => [...adminKeys.staff(), id] as const,

  
}

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Company Type Query Keys
 * -----------------------------------------------------------------------------
 */

export const companyTypeKeys = {
  all: ['company-types'] as const,

  lists: () => [...companyTypeKeys.all, 'list'] as const,

  list: () => [...companyTypeKeys.lists()] as const,

  details: () => [...companyTypeKeys.all, 'detail'] as const,

  detail: (id: string) =>
    [...companyTypeKeys.details(), id] as const,
}

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Association Type Query Keys
 * -----------------------------------------------------------------------------
 */

export const associationTypeKeys = {
  all: ['association-types'] as const,

  lists: () => [...associationTypeKeys.all, 'list'] as const,

  list: () => [...associationTypeKeys.lists()] as const,

  details: () => [...associationTypeKeys.all, 'detail'] as const,

  detail: (id: string) =>
    [...associationTypeKeys.details(), id] as const,
}