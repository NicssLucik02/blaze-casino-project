import styles from './caseResult.module.scss';
import { PrimaryButton } from '@/components/uikit/Buttons/PrimaryButton/PrimaryButton';
import { CaseItem } from '../../../CaseItem/CaseItem';
import { SecondaryButton } from '@/components/uikit/Buttons/SecondaryButton/SecondaryButton';
import { CaseItem as CaseItemType } from '@/types/caseTypes';
type CaseResultProps = {
  winningItem: CaseItemType;
  handleOpenAgain: () => void;
  handleBackToCase: () => void;
};

export const CaseResult: React.FC<CaseResultProps> = ({
  winningItem,
  handleOpenAgain,
  handleBackToCase,
}) => {
  return (
    <div className={styles['resultOverlay']}>
      <div className={styles['resultCard']}>
        <ul className={styles['winningItemWrapper']}>
          <CaseItem
            title={winningItem.name}
            rarity={winningItem.rarity}
            itemImage={winningItem.image}
            size="large"
          />
        </ul>
        <div className={styles['winningItemValue']}>${winningItem.value}</div>
        <div className={styles['resultCardButtons']}>
          <PrimaryButton
            content="Open Again"
            widthSize="100%"
            handler={handleOpenAgain}
          />
          <SecondaryButton
            content="Back to Case"
            widthSize="100%"
            handler={handleBackToCase}
          />
        </div>
      </div>
    </div>
  );
};
