'use client';

import { GameHistory } from '@/components/uikit/GameHistory/GameHistory';
import { crashTableConfig } from '@/config/games/crash-table.config';
import { casesTableConfig } from '@/config/games/cases-table.config';
import { useBetHistory } from '@/hooks/CrashGame/useCrashGameHistory';

import React from 'react';
import { useCasesHistory } from '@/hooks/CasesGame/useCasesHistory';
import { GamesTypes } from '@/types/enums';

type GameHistoryWrapperProps = {
  gameType: GamesTypes;
  limit?: number;
  offset?: number;
};

export const GameHistoryWrapper = React.memo<GameHistoryWrapperProps>(
  ({ gameType, limit = 10, offset = 0 }) => {
    const { data: crashData, isLoading: crashLoading } = useBetHistory({
      limit,
      offset,
    });

    const { data: casesData, isLoading: casesLoading } = useCasesHistory({
      limit,
      offset,
    });

    if (gameType === GamesTypes.CRASH) {
      return (
        <GameHistory
          config={crashTableConfig}
          historyData={crashData?.bets}
          isLoading={crashLoading}
        />
      );
    }

    if (gameType === GamesTypes.CASES) {
      return (
        <GameHistory
          config={casesTableConfig}
          historyData={casesData?.openings}
          isLoading={casesLoading}
        />
      );
    }

    return null;
  }
);

GameHistoryWrapper.displayName = 'GameHistoryWrapper';
