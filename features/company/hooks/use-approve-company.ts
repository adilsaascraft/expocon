import { useMutation, useQueryClient } from '@tanstack/react-query'

import { companyService } from '../services/company.service'
import { companyQueryKeys } from '../lib/company-query-keys'

export function useApproveCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: companyService.approveCompany,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: companyQueryKeys.all,
      })
    },
  })
}
