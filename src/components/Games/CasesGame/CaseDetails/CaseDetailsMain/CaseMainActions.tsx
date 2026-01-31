import styles from './caseMain.module.scss';
import { PrimaryButton } from '@/components/uikit/Buttons/PrimaryButton/PrimaryButton';
import { Switcher } from '@/components/uikit/Switcher/Switcher';
import { memo, useState } from 'react';

type CaseMainActionsProps = {
  handleOpenCase: (skipAnimation?: boolean) => void;
};
export const CaseMainActions: React.FC<CaseMainActionsProps> = memo(
  ({ handleOpenCase }) => {
    const [fastOpen, setFastOpen] = useState(false);

    const onOpenCase = () => {
      handleOpenCase(fastOpen);
    };
    return (
      <div className={styles['caseMainActions']}>
        <PrimaryButton
          content="Open case"
          widthSize="50%"
          handler={onOpenCase}
        />

        <div className={styles['caseMainActionsSwitcherWrapper']}>
          <Switcher active={fastOpen} handler={() => setFastOpen(!fastOpen)} />
          <p className={styles['caseMainActionText']}>without animation</p>
        </div>
      </div>
    );
  }
);

CaseMainActions.displayName = 'CaseMainActions';
