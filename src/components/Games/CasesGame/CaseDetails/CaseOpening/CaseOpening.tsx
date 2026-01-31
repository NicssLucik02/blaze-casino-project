import styles from './caseOpening.module.scss';
import Image from 'next/image';
import CaseImageAlt from '@/assets/images/case.png';
import type { CaseItem as CaseItemType } from '@/types/caseTypes';
import { CaseItem } from '../../CaseItem/CaseItem';
import { CaseResult } from './CaseResult/CaseResult';
import { useCaseRoulette } from '@/hooks/CasesGame/useCasesRoulette';

import { StaticImageData } from 'next/image';

type CaseOpeningProps = {
  items: CaseItemType[];
  caseImage?: string | StaticImageData;
  winningItem: CaseItemType;
  skipAnimation?: boolean;
  handleOpenAgain: () => void;
  handleBackToCase: () => void;
};

export const CaseOpening: React.FC<CaseOpeningProps> = ({
  items,
  caseImage,
  winningItem,
  skipAnimation = false,
  handleOpenAgain,
  handleBackToCase,
}) => {
  const { rouletteRef, rouletteItems, isAnimating, showResult, handleSkip } =
    useCaseRoulette({
      items,
      winningItem,
      skipAnimation,
    });

  return (
    <div className={styles['caseOpening']}>
      {!skipAnimation && (
        <div className={styles['rouletteContainer']}>
          <div className={styles['centerLine']} />

          <div className={styles['rouletteWrapper']}>
            <div ref={rouletteRef} className={styles['roulette']}>
              {rouletteItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className={styles['rouletteItemWrapper']}
                >
                  <CaseItem
                    title={item.name}
                    rarity={item.rarity}
                    itemImage={item.image}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={styles['gradientLeft']} />
          <div className={styles['gradientRight']} />
        </div>
      )}

      {!skipAnimation && isAnimating && (
        <button className={styles['skipAnimationButton']} onClick={handleSkip}>
          Skip Animation
        </button>
      )}

      {!skipAnimation && (
        <Image
          src={caseImage || CaseImageAlt}
          alt="Case Image"
          className={styles['caseImage']}
        />
      )}

      {(skipAnimation || showResult) && (
        <CaseResult
          winningItem={winningItem}
          handleOpenAgain={handleOpenAgain}
          handleBackToCase={handleBackToCase}
        />
      )}
    </div>
  );
};
