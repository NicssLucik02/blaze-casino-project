import Gloves from '@/assets/images/caseItems/item-25.png';
import USP2 from '@/assets/images/caseItems/item-26.png';
import Gloves2 from '@/assets/images/caseItems/item-27.png';
import Gloves3 from '@/assets/images/caseItems/item-28.png';
import Glock3 from '@/assets/images/caseItems/item-29.png';
import Glock4 from '@/assets/images/caseItems/item-31.png';
import M16 from '@/assets/images/caseItems/item-32.png';
import AWP4 from '@/assets/images/caseItems/item-33.png';
import USP3 from '@/assets/images/caseItems/item-34.png';
import USP4 from '@/assets/images/caseItems/item-35.png';
import M16Blue from '@/assets/images/caseItems/item-21.png';
import AK47Imperatrice from '@/assets/images/caseItems/item-23.png';
import AK47BlueLaminate from '@/assets/images/caseItems/item-24.png';

export const SPACE_ITEMS_MOCKS = {
  Star: {
    displayName: 'Gloves | Desert Warfare',
    image: Gloves,
  },
  Moon: {
    displayName: 'USP-S | Dark Water',
    image: USP2,
  },
  Comet: {
    displayName: 'Gloves | Bloomstick',
    image: Gloves2,
  },
  UFO: {
    displayName: 'M16 | Nemesis',
    image: M16,
  },
  Earth: {
    displayName: ' Glock | Copper Galaxy',
    image: Glock3,
  },
  Saturn: {
    displayName: 'AWP | Eco',
    image: AWP4,
  },
  Galaxy: {
    displayName: 'M16 | Griffin',
    image: M16Blue,
  },
  Rocket: {
    displayName: 'AK-47 | Blue Laminate',
    image: AK47BlueLaminate,
  },
  Alien: {
    displayName: 'Gloves | Electric Hive',
    image: Gloves3,
  },
  'Glowing Star': {
    displayName: 'Glock | Hyper Beast',
    image: Glock4,
  },
  Dizzy: {
    displayName: 'AK-47 | Imperatrice',
    image: AK47Imperatrice,
  },
  'Shooting Star': {
    displayName: 'USP | Bloomstick',
    image: USP3,
  },
  Telescope: {
    displayName: 'AWP | Gungnir',
    image: AWP4,
  },
  Sun: {
    displayName: 'USP | Doppler',
    image: USP4,
  },
} as const;
