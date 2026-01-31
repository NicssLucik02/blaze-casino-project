import { casesApiService } from '@/services/cases/cases-api.service';
import { CasesQueryKeys } from '@/services/cases/cases-query.service';
import { CasesHistoryParams } from '@/types/caseTypes';
import { useQuery } from '@tanstack/react-query';

export function useCasesHistory(params?: CasesHistoryParams) {
  return useQuery({
    queryKey: CasesQueryKeys.history(params),
    queryFn: () => casesApiService.getHistory(params),
    staleTime: 30000,
    gcTime: 5 * 60 * 1000,
  });
}
