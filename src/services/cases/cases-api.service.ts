import {
  CASE_ITEMS_MAPPING,
  mapBackendCase,
  mapBackendItem,
} from '@/utils/itemMapper';
import { apiService } from '../api.service';
import { tokenStorage } from '../token.service';
import type {
  CasesListResponse,
  CaseDetailResponse,
  OpenCaseRequest,
  OpenCaseResponse,
  CasesHistoryResponse,
  CasesHistoryParams,
} from '@/types/caseTypes';
import { getOriginalCaseName } from '@/utils/getOriginalCaseName';
import { CASE_MOCKS } from '@/mocks/cases/caseMock';

class CasesApiService {
  private readonly endpoint = '/cases';

  async getAllCases(): Promise<CasesListResponse> {
    const token = tokenStorage.getAccessToken();
    const response = await apiService.get<CasesListResponse>(
      this.endpoint,
      token
    );

    return {
      ...response,
      cases: response.cases.map(caseItem => {
        const mappedCase = mapBackendCase(caseItem);
        return {
          ...mappedCase,
          items: caseItem.items || [],
          _originalName: caseItem.name,
        };
      }),
    };
  }

  async getCaseById(id: string): Promise<CaseDetailResponse> {
    const token = tokenStorage.getAccessToken();
    const response = await apiService.get<CaseDetailResponse>(
      `${this.endpoint}/${id}`,
      token
    );

    const originalName = response.name;
    const mappedCase = mapBackendCase(response);

    return {
      ...mappedCase,
      items: response.items.map(item => mapBackendItem(item, originalName)),
    };
  }

  async openCase(
    id: string,
    data?: OpenCaseRequest
  ): Promise<OpenCaseResponse> {
    const token = tokenStorage.getAccessToken();
    const response = await apiService.post<OpenCaseResponse>(
      `${this.endpoint}/${id}/open`,
      data,
      token
    );

    const caseData = await this.getCaseById(id);

    return {
      ...response,
      item: mapBackendItem(
        response.item,
        caseData._originalName || caseData.name
      ),
    };
  }

  async getHistory(params?: CasesHistoryParams): Promise<CasesHistoryResponse> {
    const token = tokenStorage.getAccessToken();
    const queryParams = new URLSearchParams();

    if (params?.limit) {
      queryParams.append('limit', params.limit.toString());
    }
    if (params?.offset) {
      queryParams.append('offset', params.offset.toString());
    }

    const query = queryParams.toString();
    const url = query
      ? `${this.endpoint}/history?${query}`
      : `${this.endpoint}/history`;

    const response = await apiService.get<CasesHistoryResponse>(url, token);

    return {
      ...response,
      openings: response.openings.map(opening => {
        const originalCaseName = getOriginalCaseName(opening.caseName);

        const itemMock =
          CASE_ITEMS_MAPPING[originalCaseName]?.[opening.itemName];

        return {
          ...opening,
          caseName:
            CASE_MOCKS[originalCaseName]?.displayName || opening.caseName,
          itemName: itemMock?.displayName || opening.itemName,
          itemImage: itemMock?.image || opening.itemImage,
        };
      }),
    };
  }
}

export const casesApiService = new CasesApiService();
