'use client';

import { useCases } from '@/hooks/CasesGame/useCases';
import { CaseCard } from './CaseCard/CaseCard';
import styles from './casesGame.module.scss';

export const CasesGame = () => {
  const { data } = useCases();

  return (
    <div className={styles['casesGame']}>
      <div className={styles['casesGameContainer']}>
        {data?.cases.map((caseItem, index) => (
          <CaseCard
            key={caseItem.id}
            caseId={caseItem.id}
            name={caseItem.name}
            value={caseItem.price}
            description={caseItem.description}
            image={caseItem.image}
            starsCount={index + 1}
          />
        ))}
      </div>
    </div>
  );
};
