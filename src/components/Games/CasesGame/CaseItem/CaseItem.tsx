import Image, { StaticImageData } from 'next/image';
import styles from './caseItem.module.scss';
import classNames from 'classnames';

import { CSSProperties } from 'react';
import { RARITY_COLORS } from '@/config/colors';
import Knife from '../../../../assets/images/caseItems/item-karambit-vanilla.png';

type CaseItemProps = {
  title: string;
  itemImage?: string | StaticImageData;
  rarity: string;
  size?: 'normal' | 'large';
};

export const CaseItem: React.FC<CaseItemProps> = ({
  title,
  itemImage,
  rarity,
  size = 'normal',
}) => {
  const rarityColor = RARITY_COLORS[rarity] || '#A0A0A0';
  const imageSize = size === 'large' ? 125 : 78;

  return (
    <li
      className={classNames(styles['caseItem'], {
        [styles['large']]: size === 'large',
      })}
      style={{ '--rarity-color': rarityColor } as CSSProperties}
    >
      <p className={styles['caseItemTitle']}>{title}</p>
      <Image
        src={itemImage || Knife}
        width={imageSize}
        height={imageSize}
        className={styles['caseItemImage']}
        alt={title}
      />
    </li>
  );
};
