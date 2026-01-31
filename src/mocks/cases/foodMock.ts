import Gloves4 from '@/assets/images/caseItems/item-22.png';
import AWP5 from '@/assets/images/caseItems/item-36.png';
import MP9Gradient from '@/assets/images/caseItems/item-37.png';
import MP7Hypno from '@/assets/images/caseItems/item-39.png';
import XM1014Flame from '@/assets/images/caseItems/item-44.png';
import XM1014Red from '@/assets/images/caseItems/item-45.png';
import TEC9Pink from '@/assets/images/caseItems/item-46.png';
import TEC9Yellow from '@/assets/images/caseItems/item-47.png';
import TEC9Flame from '@/assets/images/caseItems/item-48.png';
import P90Grey from '@/assets/images/caseItems/item-51.png';
import P90PGold from '@/assets/images/caseItems/item-52.png';
import M4A1Purple from '@/assets/images/caseItems/item-54.png';
import FamasGreen from '@/assets/images/caseItems/item-61.png';
import NegevGold from '@/assets/images/caseItems/item-66.png';

export const FOOD_ITEMS_MOCKS = {
  Apple: {
    displayName: 'Gloves | Grassland',
    image: Gloves4,
  },
  Banana: {
    displayName: 'MP-7 | Gradient',
    image: MP9Gradient,
  },
  Bread: {
    displayName: 'Negev | Power Loader',
    image: NegevGold,
  },
  Carrot: {
    displayName: 'AWP | Rust Coat',
    image: AWP5,
  },
  Cucumber: {
    displayName: 'Tec-9 | Decimator',
    image: TEC9Pink,
  },
  Pizza: {
    displayName: 'FAMAS | Spitfire',
    image: FamasGreen,
  },
  Burger: {
    displayName: 'MP-7 | Hypnotic',
    image: MP7Hypno,
  },
  Taco: {
    displayName: 'P90 | Trigon',
    image: P90Grey,
  },
  Cake: {
    displayName: 'XM1014 | Incinegator',
    image: XM1014Flame,
  },
  Sushi: {
    displayName: 'Tec-9 | Citric Acid',
    image: TEC9Yellow,
  },
  Lobster: {
    displayName: 'XM1014 | Red Skin',
    image: XM1014Red,
  },
  Champagne: {
    displayName: 'M4A4 | Galaxy',
    image: M4A1Purple,
  },
  'Birthday Cake': {
    displayName: 'TEC-9 | Flame',
    image: TEC9Flame,
  },
  Diamond: {
    displayName: 'P90 | Gold Standard',
    image: P90PGold,
  },
} as const;
