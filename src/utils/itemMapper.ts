import type { CaseItem } from '@/types/caseTypes';
import { StaticImageData } from 'next/image';

import { ANIMALS_ITEMS_MOCKS } from '@/mocks/cases/animalMock';
import { SPACE_ITEMS_MOCKS } from '@/mocks/cases/spaceMock';
import { FOOD_ITEMS_MOCKS } from '@/mocks/cases/foodMock';
import { SPORT_ITEMS_MOCKS } from '@/mocks/cases/sportMock';
import { CASE_MOCKS } from '@/mocks/cases/caseMock';

export const CASE_ITEMS_MAPPING: Record<
  string,
  Record<string, { displayName: string; image: StaticImageData | string }>
> = {
  'Animal Case': ANIMALS_ITEMS_MOCKS,
  'Animals Case': ANIMALS_ITEMS_MOCKS,
  'Space Case': SPACE_ITEMS_MOCKS,
  Space: SPACE_ITEMS_MOCKS,
  'Food Case': FOOD_ITEMS_MOCKS,
  Food: FOOD_ITEMS_MOCKS,
  'Sport Case': SPORT_ITEMS_MOCKS,
  'Sports Case': SPORT_ITEMS_MOCKS,
  Sport: SPORT_ITEMS_MOCKS,
};

export function mapBackendCase(backendCase: {
  id: string;
  name: string;
  price: number;
  description?: string;
  image: string | StaticImageData;
}) {
  const caseMock = CASE_MOCKS[backendCase.name];

  return {
    id: backendCase.id,
    name: caseMock?.displayName || backendCase.name,
    price: backendCase.price,
    description: caseMock?.description || backendCase.description,
    image: caseMock?.image || backendCase.image,
  };
}

export function mapBackendItem(
  backendItem: {
    id: string;
    name: string;
    rarity: string;
    value: number;
    chance?: number;
    image?: string | StaticImageData;
  },
  caseName: string
): CaseItem {
  const caseMocks = CASE_ITEMS_MAPPING[caseName];
  const itemMock = caseMocks?.[backendItem.name];

  if (!itemMock) {
    return {
      ...backendItem,
      image: backendItem.image || '',
      chance: backendItem.chance || 0,
    } as CaseItem;
  }

  return {
    id: backendItem.id,
    name: itemMock.displayName,
    image: itemMock.image,
    rarity: backendItem.rarity,
    value: backendItem.value,
    chance: backendItem.chance || 0,
  };
}
