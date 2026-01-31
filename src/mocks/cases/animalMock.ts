import AK47NeonRevolutionImage from '@/assets/images/caseItems/item-ak-47-neonrevolution.png';
import FiveSeven from '@/assets/images/caseItems/item-five-seven-coolant.png';
import Knife2 from '@/assets/images/caseItems/knife-2.png';
import AWP from '@/assets/images/caseItems/item-17.png';
import AWPPink from '@/assets/images/caseItems/item-20.png';
import Glock from '@/assets/images/caseItems/item-30.png';
import MP9 from '@/assets/images/caseItems/item-40.png';
import P90 from '@/assets/images/caseItems/item-50.png';
import Galil from '@/assets/images/caseItems/item-70.png';
import Negev from '@/assets/images/caseItems/item-68.png';
import Mac10 from '@/assets/images/caseItems/item-stattrakmac-10-neonrider.png';
import KerambitKnife from '@/assets/images/caseItems/item-karambit-vanilla.png';
import USPNeon from '@/assets/images/caseItems/item-usp-s-neo-noir.png';
import Famas from '@/assets/images/caseItems/item-60.png';

export const ANIMALS_ITEMS_MOCKS = {
  Mouse: {
    displayName: 'Five Seven Coolant',
    image: FiveSeven,
  },
  Rabbit: {
    displayName: 'Galil AR | Urban Rubble',
    image: Galil,
  },
  Frog: {
    displayName: 'AWP | Groundwater',
    image: AWP,
  },
  Chicken: {
    displayName: 'MP9 | Hot Rod',
    image: MP9,
  },
  Pig: {
    displayName: 'Glock-18 | Water Elemental',
    image: Glock,
  },
  Panda: {
    displayName: 'AK-47 | Neon Revolution',
    image: AK47NeonRevolutionImage,
  },
  Fox: {
    displayName: 'USP | Neon Noir',
    image: USPNeon,
  },
  Raccoon: {
    displayName: 'AWP | Graphite',
    image: AWPPink,
  },
  Lion: {
    displayName: 'Hunt Knife | Vulcan',
    image: Knife2,
  },
  Tiger: {
    displayName: 'Famas | Cyrex',
    image: Famas,
  },
  Unicorn: {
    displayName: 'P90 | Asiimov',
    image: P90,
  },
  Dragon: {
    displayName: 'Negev | Fire Serpent',
    image: Negev,
  },
  'T-Rex': {
    displayName: 'Uzi | Neon Rider',
    image: Mac10,
  },
  Crown: {
    displayName: 'Karambit | Fade',
    image: KerambitKnife,
  },
} as const;
