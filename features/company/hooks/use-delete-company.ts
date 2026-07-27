import { useMutation, useQueryClient } from '@tanstack/react-query'

import { companyService } from '../services/company.service'
import { companyQueryKeys } from '../lib/company-query-keys'

export function useDeleteCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: companyService.deleteCompany,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: companyQueryKeys.all,
      })
    },
  })
}
