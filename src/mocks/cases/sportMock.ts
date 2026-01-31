import MP9Rider from '@/assets/images/caseItems/item-38.png';
import XM1014 from '@/assets/images/caseItems/item-42.png';
import XM1014Yellow from '@/assets/images/caseItems/item-43.png';
import TEC9Orange from '@/assets/images/caseItems/item-49.png';
import P90Pink from '@/assets/images/caseItems/item-53.png';
import M4A1Flame from '@/assets/images/caseItems/item-55.png';
import M4A1Asimov from '@/assets/images/caseItems/item-56.png';
import M4A1Red from '@/assets/images/caseItems/item-57.png';
import FamasPurple from '@/assets/images/caseItems/item-58.png';
import FamasRed from '@/assets/images/caseItems/item-59.png';
import Mac10Pink from '@/assets/images/caseItems/item-63.png';
import Mac10Gradient from '@/assets/images/caseItems/item-64.png';
import Mac10Blue from '@/assets/images/caseItems/item-65.png';
import Famas from '@/assets/images/caseItems/item-60.png';

export const SPORT_ITEMS_MOCKS = {
  'Soccer Ball': {
    displayName: 'XM1014 | Seasons',
    image: XM1014,
  },
  Basketball: {
    displayName: 'Famas | Exo',
    image: Famas,
  },
  Football: {
    displayName: 'MP9 | Rider',
    image: MP9Rider,
  },
  Baseball: {
    displayName: 'XM1014 | Heat',
    image: XM1014Yellow,
  },
  Tennis: {
    displayName: 'Tec-9 | Cartel',
    image: TEC9Orange,
  },
  Volleyball: {
    displayName: 'M4A4 | Asimov',
    image: M4A1Asimov,
  },
  'Ping Pong': {
    displayName: 'P90 | Fade',
    image: P90Pink,
  },
  Boxing: {
    displayName: 'Famax | Purple Business',
    image: FamasPurple,
  },
  'Gold Medal': {
    displayName: 'MAC-10 | Indigo',
    image: Mac10Blue,
  },
  Trophy: {
    displayName: 'Famas | Red',
    image: FamasRed,
  },
  'Military Medal': {
    displayName: 'M4A4 | Howl',
    image: M4A1Red,
  },
  Crown: {
    displayName: 'M4A4 | Blaze',
    image: M4A1Flame,
  },
  Medal: {
    displayName: 'Mac-10 | Wild Lotus',
    image: Mac10Pink,
  },
  Lightning: {
    displayName: 'Mac-10 | Fade',
    image: Mac10Gradient,
  },
} as const;
