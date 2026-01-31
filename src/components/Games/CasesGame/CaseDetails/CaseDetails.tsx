'use client';

import styles from './caseDetails.module.scss';
import { CaseItem } from '../CaseItem/CaseItem';
import { useCaseById } from '@/hooks/CasesGame/useCases';
import { CaseMain } from './CaseDetailsMain/CaseMain';
import { CaseOpening } from './CaseOpening/CaseOpening';
import { GamesTypes } from '@/types/enums';

import { GameHistoryWrapper } from '../../GameHistoryWrapper';
import { useCaseOpening } from '@/hooks/CasesGame/useCaseOpening';

type CaseDetailsProps = {
  caseId: string;
};

export const CaseDetails: React.FC<CaseDetailsProps> = ({ caseId }) => {
  const { data: caseData } = useCaseById(caseId);

  const {
    openingResult,
    winningItem,
    skipAnimation,
    handleOpenCase,
    handleBackToCase,
    handleOpenAgain,
  } = useCaseOpening(caseId, caseData?.name);

  if (openingResult && caseData) {
    return (
      <div className={styles['case']}>
        <div className={styles['caseContainer']}>
          <CaseOpening
            key={openingResult.openingId}
            items={caseData.items}
            caseImage={caseData.image}
            winningItem={winningItem}
            skipAnimation={skipAnimation}
            handleOpenAgain={handleOpenAgain}
            handleBackToCase={handleBackToCase}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles['case']}>
      <div className={styles['caseContainer']}>
        <CaseMain caseData={caseData} handleOpenCase={handleOpenCase} />

        <div className={styles['caseContent']}>
          <h2 className={styles['caseContentTitle']}>Case content</h2>
          <ul className={styles['caseContentList']}>
            {caseData?.items.map(item => (
              <CaseItem
                key={item.id}
                title={item.name}
                rarity={item.rarity}
                itemImage={item.image}
              />
            ))}
          </ul>
        </div>
      </div>
      <GameHistoryWrapper gameType={GamesTypes.CASES} />
    </div>
  );
};
