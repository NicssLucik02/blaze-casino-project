import { RarityTypes } from '@/types/enums';

export const RARITY_COLORS: Record<string, string> = {
  [RarityTypes.Common]: '#A0A0A0',
  [RarityTypes.Uncommon]: 'rgba(130, 201, 30, 1)',
  [RarityTypes.Rare]: 'rgba(20, 71, 230, 1)',
  [RarityTypes.Epic]: '#d32ce6',
  [RarityTypes.Legendary]: '#eb4b4b',
  [RarityTypes.Gold]: '#ffd700',
};
