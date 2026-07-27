import { useMutation, useQueryClient } from '@tanstack/react-query'

import { companyService } from '../services/company.service'
import { companyQueryKeys } from '../lib/company-query-keys'

export function useRejectCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: companyService.rejectCompany,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: companyQueryKeys.all,
      })
    },
  })
}
