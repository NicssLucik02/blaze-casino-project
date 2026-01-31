import styles from '@/components/uikit/GameHistory/gameHistory.module.scss';
import { formatDate } from '@/utils/formatters';
import { TableConfig } from '@/types/tableTypes';
import { CaseOpeningRecord } from '@/types/caseTypes';

export const casesTableConfig: TableConfig<CaseOpeningRecord> = {
  columns: [
    {
      key: 'date',
      label: 'Date',
      render: item => formatDate(item.createdAt),
    },
    {
      key: 'case',
      label: 'Case',
      render: item => item.caseName,
    },
    {
      key: 'item',
      label: 'Item',
      render: item => (
        <div className={styles['item-cell']}>
          <span>{item.itemName}</span>
        </div>
      ),
    },
    {
      key: 'rarity',
      label: 'Rarity',
      render: item => {
        const rarityClass = styles[`rarity-${item.itemRarity.toLowerCase()}`];
        return <span className={rarityClass}>{item.itemRarity}</span>;
      },
      className: styles['highlightRarity'],
    },
    {
      key: 'value',
      label: 'Value',
      render: item => <span>${item.itemValue.toFixed(2)}</span>,
    },
    {
      key: 'profit',
      label: 'Profit',
      render: item => {
        const isProfit = item.profit > 0;

        return (
          <span className={isProfit ? styles['win'] : styles['lost']}>
            {isProfit ? '+' : ''}${item.profit.toFixed(2)}
          </span>
        );
      },
      className: styles['highlightProfit'],
    },
  ],
  keyExtractor: item => item.id,
};
