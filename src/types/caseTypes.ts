import { RarityTypes } from './enums';
import { StaticImageData } from 'next/image';

export interface RarityInfo {
  rarity: RarityTypes;
  chance: number;
  gradient: string;
}

export interface CaseItem {
  id: string;
  name: string;
  rarity: string;
  value: number;
  image: string | StaticImageData;
  chance: number;
}

export interface Case {
  id: string;
  name: string;
  price: number;
  image: string | StaticImageData;
  items: CaseItem[];
  description?: string;
}

export interface CasesListResponse {
  cases: Case[];
}

export interface CaseDetailResponse {
  id: string;
  name: string;
  price: number;
  items: CaseItem[];
  image: string | StaticImageData;
  _originalName?: string;
}

export interface OpenCaseRequest {
  clientSeed?: string;
}

export interface OpenCaseResponse {
  openingId: string;
  item: {
    id: string;
    name: string;
    rarity: string;
    image: string | StaticImageData;
    value: number;
  };
  serverSeed: string;
  clientSeed: string;
  nonce: number;
  roll: number;
  newBalance: number;
  casePrice: number;
  itemValue: number;
}

export interface CasesApiError {
  message: string;
  statusCode: number;
}

export interface CasesHistoryParams {
  limit?: number;
  offset?: number;
}

export interface CaseOpeningRecord {
  id: string;
  createdAt: string;
  caseName: string;
  casePrice: number;
  itemName: string;
  itemValue: number;
  itemRarity: RarityTypes;
  itemImage: string | StaticImageData;
  profit: number;
}

export interface CasesHistoryResponse {
  openings: CaseOpeningRecord[];
}
