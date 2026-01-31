import Chroma from '@/assets/images/cases/chroma-case.png';
import Prisma from '@/assets/images/cases/prisma-case.png';
import Wildfire from '@/assets/images/cases/wildfire-case.png';
import Riptide from '@/assets/images/cases/riptide-case.png';

import { StaticImageData } from 'next/image';

export const CASE_MOCKS: Record<
  string,
  {
    displayName: string;
    image: StaticImageData | string;
    description: string;
  }
> = {
  'Animal Case': {
    displayName: 'Operation Wildfire Case',
    image: Wildfire,
    description:
      'Unleash the wild with this fierce collection of legendary skins from the wilderness.',
  },
  'Space Case': {
    displayName: 'Prisma Case',
    image: Prisma,
    description:
      'Journey through the cosmos with vibrant, prismatic weapon finishes that shine like stars.',
  },

  'Food Case': {
    displayName: 'Chroma Case',
    image: Chroma,
    description:
      'A colorful collection featuring bold, chromatic designs for every weapon in your arsenal.',
  },

  'Sports Case': {
    displayName: 'Operation Riptide Case',
    image: Riptide,
    description:
      'Ride the wave of victory with championship-grade skins from Operation Riptide.',
  },
};
