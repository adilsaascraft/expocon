import { useMutation, useQueryClient } from '@tanstack/react-query'

import { companyService } from '../services/company.service'
import { companyQueryKeys } from '../lib/company-query-keys'

import type { UpdateCompanyRequest } from '../types/company.types'

interface UpdateCompanyVariables {
  id: string
  payload: UpdateCompanyRequest
}

export function useUpdateCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: UpdateCompanyVariables) =>
      companyService.updateCompany(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: companyQueryKeys.all,
      })

      queryClient.invalidateQueries({
        queryKey: companyQueryKeys.detail(variables.id),
      })
    },
  })
}
