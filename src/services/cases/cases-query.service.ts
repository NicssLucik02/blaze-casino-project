import type { QueryClient } from '@tanstack/react-query';
import { casesApiService } from './cases-api.service';
import type {
  CasesListResponse,
  CaseDetailResponse,
  CasesHistoryResponse,
  CasesHistoryParams,
  Case,
} from '@/types/caseTypes';

export class CasesQueryKeys {
  static readonly base = ['cases'] as const;
  static readonly all = () => [...this.base, 'all'] as const;
  static readonly detail = (id: string) =>
    [...this.base, 'detail', id] as const;
  static readonly history = (params?: CasesHistoryParams) =>
    [...this.base, 'history', params] as const;
}

class CasesQueryService {
  async prefetchAllCases(queryClient: QueryClient) {
    await queryClient.prefetchQuery({
      queryKey: CasesQueryKeys.all(),
      queryFn: () => casesApiService.getAllCases(),
    });
  }

  invalidateAllCases(queryClient: QueryClient) {
    return queryClient.invalidateQueries({
      queryKey: CasesQueryKeys.all(),
    });
  }

  setAllCasesData(queryClient: QueryClient, data: CasesListResponse) {
    queryClient.setQueryData(CasesQueryKeys.all(), data);
  }

  getAllCasesData(queryClient: QueryClient): CasesListResponse | undefined {
    return queryClient.getQueryData(CasesQueryKeys.all());
  }

  updateAllCasesData(
    queryClient: QueryClient,
    updater: (
      old: CasesListResponse | undefined
    ) => CasesListResponse | undefined
  ) {
    queryClient.setQueryData(CasesQueryKeys.all(), updater);
  }

  async prefetchCaseDetail(queryClient: QueryClient, id: string) {
    await queryClient.prefetchQuery({
      queryKey: CasesQueryKeys.detail(id),
      queryFn: () => casesApiService.getCaseById(id),
    });
  }

  invalidateCaseDetail(queryClient: QueryClient, id: string) {
    return queryClient.invalidateQueries({
      queryKey: CasesQueryKeys.detail(id),
    });
  }

  setCaseDetailData(
    queryClient: QueryClient,
    id: string,
    data: CaseDetailResponse
  ) {
    queryClient.setQueryData(CasesQueryKeys.detail(id), data);
  }

  getCaseDetailData(
    queryClient: QueryClient,
    id: string
  ): CaseDetailResponse | undefined {
    return queryClient.getQueryData(CasesQueryKeys.detail(id));
  }

  updateCaseDetailData(
    queryClient: QueryClient,
    id: string,
    updater: (old: CaseDetailResponse | undefined) => CaseDetailResponse
  ) {
    queryClient.setQueryData(CasesQueryKeys.detail(id), updater);
  }

  async prefetchHistory(queryClient: QueryClient, params?: CasesHistoryParams) {
    await queryClient.prefetchQuery({
      queryKey: CasesQueryKeys.history(params),
      queryFn: () => casesApiService.getHistory(params),
    });
  }

  invalidateHistory(queryClient: QueryClient, params?: CasesHistoryParams) {
    if (params) {
      return queryClient.invalidateQueries({
        queryKey: CasesQueryKeys.history(params),
      });
    }

    return queryClient.invalidateQueries({
      queryKey: [...CasesQueryKeys.base, 'history'],
    });
  }

  setHistoryData(
    queryClient: QueryClient,
    params: CasesHistoryParams | undefined,
    data: CasesHistoryResponse
  ) {
    queryClient.setQueryData(CasesQueryKeys.history(params), data);
  }

  getHistoryData(
    queryClient: QueryClient,
    params?: CasesHistoryParams
  ): CasesHistoryResponse | undefined {
    return queryClient.getQueryData(CasesQueryKeys.history(params));
  }

  updateHistoryData(
    queryClient: QueryClient,
    params: CasesHistoryParams | undefined,
    updater: (old: CasesHistoryResponse | undefined) => CasesHistoryResponse
  ) {
    queryClient.setQueryData(CasesQueryKeys.history(params), updater);
  }

  prependHistoryItem(
    queryClient: QueryClient,
    params: CasesHistoryParams | undefined,
    newItem: CasesHistoryResponse['openings'][0]
  ) {
    this.updateHistoryData(queryClient, params, old => {
      if (!old) return { openings: [newItem] };

      return {
        openings: [newItem, ...old.openings],
      };
    });
  }

  findCaseInCache(queryClient: QueryClient, id: string): Case | undefined {
    const allCases = this.getAllCasesData(queryClient);
    return allCases?.cases.find(c => c.id === id);
  }

  findCaseByNameInCache(
    queryClient: QueryClient,
    name: string
  ): Case | undefined {
    const allCases = this.getAllCasesData(queryClient);
    return allCases?.cases.find(c => c.name === name);
  }

  updateCasePrice(queryClient: QueryClient, id: string, newPrice: number) {
    this.updateAllCasesData(queryClient, old => {
      if (!old) return undefined;

      return {
        ...old,
        cases: old.cases.map(c =>
          c.id === id ? { ...c, price: newPrice } : c
        ),
      };
    });
  }

  clearCasesCache(queryClient: QueryClient) {
    queryClient.removeQueries({
      queryKey: CasesQueryKeys.base,
    });
  }

  clearHistoryCache(queryClient: QueryClient) {
    queryClient.removeQueries({
      queryKey: [...CasesQueryKeys.base, 'history'],
    });
  }
}

export const casesQueryService = new CasesQueryService();

export default CasesQueryService;
