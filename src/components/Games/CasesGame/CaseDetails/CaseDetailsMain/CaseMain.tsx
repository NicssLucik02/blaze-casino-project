import Image from 'next/image';
import styles from './caseMain.module.scss';
import CaseImage from '../../../../../assets/images/case.png';
import { CaseDetailResponse } from '@/types/caseTypes';
import { CaseMainActions } from './CaseMainActions';

type CaseMainProps = {
  caseData?: CaseDetailResponse;
  handleOpenCase: (skipAnimation?: boolean) => void;
};
export const CaseMain: React.FC<CaseMainProps> = ({
  caseData,
  handleOpenCase,
}) => {
  return (
    <div className={styles['caseMain']}>
      <div className={styles['caseMainInfo']}>
        <h1 className={styles['caseMainInfoName']}>{caseData?.name}</h1>
        <Image
          src={caseData?.image || CaseImage}
          className={styles['caseMainInfoImage']}
          alt="black-standart"
        />
      </div>
      <CaseMainActions handleOpenCase={handleOpenCase} />
    </div>
  );
};
