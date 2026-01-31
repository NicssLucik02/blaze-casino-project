import { casesApiService } from './cases-api.service';
import type {
  CaseDetailResponse,
  OpenCaseRequest,
  OpenCaseResponse,
  Case,
  CaseItem,
} from '@/types/caseTypes';

class CasesService {
  async getAllCases(): Promise<Case[]> {
    const response = await casesApiService.getAllCases();
    return response.cases;
  }

  async getCaseById(id: string): Promise<CaseDetailResponse> {
    return casesApiService.getCaseById(id);
  }

  async openCase(id: string, clientSeed?: string): Promise<OpenCaseResponse> {
    const data: OpenCaseRequest = clientSeed ? { clientSeed } : {};
    return casesApiService.openCase(id, data);
  }

  canOpenCase(casePrice: number, userBalance: number): boolean {
    return userBalance >= casePrice;
  }

  calculateExpectedValue(items: CaseItem[]): number {
    return items.reduce((sum, item) => {
      return sum + (item.value * item.chance) / 100;
    }, 0);
  }

  calculateROI(casePrice: number, items: CaseItem[]): number {
    const expectedValue = this.calculateExpectedValue(items);
    return ((expectedValue - casePrice) / casePrice) * 100;
  }

  getRarestItem(items: CaseItem[]): CaseItem | null {
    if (items.length === 0) return null;
    return items.reduce((rarest, item) =>
      item.chance < rarest.chance ? item : rarest
    );
  }

  getMostValuableItem(items: CaseItem[]): CaseItem | null {
    if (items.length === 0) return null;
    return items.reduce((mostValuable, item) =>
      item.value > mostValuable.value ? item : mostValuable
    );
  }

  groupItemsByRarity(items: CaseItem[]): Record<string, CaseItem[]> {
    return items.reduce(
      (groups, item) => {
        const rarity = item.rarity;
        if (!groups[rarity]) {
          groups[rarity] = [];
        }
        groups[rarity].push(item);
        return groups;
      },
      {} as Record<string, CaseItem[]>
    );
  }

  getCaseStatistics(caseData: CaseDetailResponse) {
    const items = caseData.items;

    return {
      totalItems: items.length,
      totalValue: items.reduce((sum, item) => sum + item.value, 0),
      averageValue:
        items.reduce((sum, item) => sum + item.value, 0) / items.length,
      expectedValue: this.calculateExpectedValue(items),
      roi: this.calculateROI(caseData.price, items),
      rarestItem: this.getRarestItem(items),
      mostValuableItem: this.getMostValuableItem(items),
      itemsByRarity: this.groupItemsByRarity(items),
    };
  }

  generateClientSeed(): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    return `${timestamp}_${random}`;
  }

  async verifyProvablyFair(
    serverSeed: string,
    clientSeed: string,
    nonce: number,
    expectedRoll: number
  ): Promise<boolean> {
    try {
      const encoder = new TextEncoder();
      const message = `${clientSeed}:${nonce}`;
      const messageData = encoder.encode(message);
      const keyData = encoder.encode(serverSeed);

      const key = await crypto.subtle.importKey(
        'raw',
        keyData,
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );

      const signature = await crypto.subtle.sign('HMAC', key, messageData);

      const hashArray = Array.from(new Uint8Array(signature));
      const hashHex = hashArray
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');

      const calculatedRoll = parseInt(hashHex.substring(0, 8), 16) / 0xffffffff;

      const epsilon = 0.0000001;
      const isValid = Math.abs(calculatedRoll - expectedRoll) < epsilon;

      return isValid;
    } catch {
      return false;
    }
  }

  sortCases(
    cases: Case[],
    sortBy: 'price' | 'name',
    order: 'asc' | 'desc' = 'asc'
  ): Case[] {
    return [...cases].sort((a, b) => {
      let comparison = 0;

      if (sortBy === 'price') {
        comparison = a.price - b.price;
      } else if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      }

      return order === 'asc' ? comparison : -comparison;
    });
  }

  filterByPriceRange(
    cases: Case[],
    minPrice?: number,
    maxPrice?: number
  ): Case[] {
    return cases.filter(c => {
      if (minPrice !== undefined && c.price < minPrice) return false;
      if (maxPrice !== undefined && c.price > maxPrice) return false;
      return true;
    });
  }

  searchByName(cases: Case[], query: string): Case[] {
    const lowerQuery = query.toLowerCase();
    return cases.filter(c => c.name.toLowerCase().includes(lowerQuery));
  }
}

export const casesService = new CasesService();
