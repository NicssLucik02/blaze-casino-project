import Image, { StaticImageData } from 'next/image';
import styles from './caseCard.module.scss';
import CoinIcon from '../../../../../public/icons/coin.svg';
import Link from 'next/link';
import Star from '../../../../../public/icons/star.svg';
import { AppRoutes } from '@/types/enums';

type CaseCardProps = {
  caseId: string;
  name: string;
  value: number;
  description?: string;
  image: string | StaticImageData;
  starsCount: number;
};

export const CaseCard: React.FC<CaseCardProps> = ({
  caseId,
  name,
  value,
  description,
  image,
  starsCount,
}) => {
  return (
    <div className={styles['caseCard']}>
      <div className={styles['caseCardRating']}>
        {Array.from({ length: starsCount }).map((_, index) => (
          <Star className={styles['caseCardStar']} key={index} alt="star" />
        ))}
      </div>
      <Link
        href={`${AppRoutes.GAMES}/cases/${caseId}`}
        className={styles['caseCardLink']}
      >
        <div className={styles['caseCardContainer']}>
          <div className={styles['caseCardInfo']}>
            <h2 className={styles['caseCardName']}>{name}</h2>
            <div className={styles['caseCardValue']}>
              {value}
              <CoinIcon width={15} height={15} />
            </div>
          </div>

          <Image src={image} className={styles['caseCardImage']} alt="case" />

          <div className={styles['caseCardDescription']}>{description}</div>
        </div>
      </Link>
    </div>
  );
};
