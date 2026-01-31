import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { casesApiService } from '@/services/cases/cases-api.service';
import {
  CasesQueryKeys,
  casesQueryService,
} from '@/services/cases/cases-query.service';
import type {
  CasesListResponse,
  CaseDetailResponse,
  OpenCaseRequest,
  OpenCaseResponse,
} from '@/types/caseTypes';
import type { User } from '@/types/auth';
import { RarityTypes } from '@/types/enums';

export function useCases() {
  return useQuery<CasesListResponse>({
    queryKey: CasesQueryKeys.all(),
    queryFn: () => casesApiService.getAllCases(),
  });
}

export function useCaseById(id: string) {
  const queryClient = useQueryClient();

  return useQuery<CaseDetailResponse>({
    queryKey: CasesQueryKeys.detail(id),
    queryFn: () => casesApiService.getCaseById(id),
    enabled: !!id,
    placeholderData: () => {
      const cachedCase = casesQueryService.findCaseInCache(queryClient, id);
      if (cachedCase) {
        return {
          ...cachedCase,
          items: [],
        } as CaseDetailResponse;
      }
    },
  });
}

export function useOpenCase() {
  const queryClient = useQueryClient();

  return useMutation<
    OpenCaseResponse,
    Error,
    { id: string; data?: OpenCaseRequest }
  >({
    mutationFn: ({ id, data }) => casesApiService.openCase(id, data),
    onSuccess: (data, variables) => {
      casesQueryService.invalidateCaseDetail(queryClient, variables.id);

      casesQueryService.invalidateHistory(queryClient);

      const caseDetail = casesQueryService.getCaseDetailData(
        queryClient,
        variables.id
      );

      casesQueryService.prependHistoryItem(queryClient, undefined, {
        id: data.openingId,
        createdAt: new Date().toISOString(),
        caseName: caseDetail?.name || 'Unknown Case',
        casePrice: data.casePrice,
        itemName: data.item.name,
        itemValue: data.item.value,
        itemRarity: data.item.rarity as RarityTypes,
        itemImage: data.item.image,
        profit: data.itemValue - data.casePrice,
      });
      queryClient.setQueryData(['user'], (oldUser: User | undefined) => {
        if (!oldUser) return oldUser;
        return {
          ...oldUser,
          balance: data.newBalance,
        };
      });
    },
  });
}

export function usePrefetchCase() {
  const queryClient = useQueryClient();

  const prefetchCase = (id: string) => {
    casesQueryService.prefetchCaseDetail(queryClient, id);
  };

  return { prefetchCase };
}

export function useCaseFromCache(id: string) {
  const queryClient = useQueryClient();
  return casesQueryService.findCaseInCache(queryClient, id);
}
