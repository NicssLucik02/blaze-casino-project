import { useState, useCallback, useRef, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useOpenCase } from './useCases';
import { mapBackendItem } from '@/utils/itemMapper';
import { getOriginalCaseName } from '@/utils/getOriginalCaseName';
import type { OpenCaseResponse, CaseItem } from '@/types/caseTypes';
import type { User } from '@/types/auth';

export function useCaseOpening(caseId: string, caseName?: string) {
  const queryClient = useQueryClient();
  const { mutate: openCase, isPending } = useOpenCase();

  const [openingResult, setOpeningResult] = useState<OpenCaseResponse | null>(
    null
  );
  const [skipAnimation, setSkipAnimation] = useState(false);

  const originalCaseNameRef = useRef<string | null>(null);

  const updateBalance = useCallback(
    (newBalance: number) => {
      queryClient.setQueryData(['user'], (oldUser: User | undefined) => {
        if (!oldUser) return oldUser;
        return {
          ...oldUser,
          balance: newBalance,
        };
      });
    },
    [queryClient]
  );

  const handleOpenCase = useCallback(
    (shouldSkipAnimation: boolean = false) => {
      setSkipAnimation(shouldSkipAnimation);

      const originalName = getOriginalCaseName(caseName || '');
      originalCaseNameRef.current = originalName;

      openCase(
        { id: caseId },
        {
          onSuccess: response => {
            const mappedItem = mapBackendItem(
              { ...response.item, chance: 0 },
              originalCaseNameRef.current || ''
            );

            setOpeningResult({
              ...response,
              item: mappedItem,
            });

            updateBalance(response.newBalance);
          },
        }
      );
    },
    [caseId, caseName, openCase, updateBalance]
  );

  const handleBackToCase = useCallback(() => {
    setOpeningResult(null);
    setSkipAnimation(false);
  }, []);

  const handleOpenAgain = useCallback(() => {
    setOpeningResult(null);
    setSkipAnimation(false);
    setTimeout(() => handleOpenCase(false), 100);
  }, [handleOpenCase]);

  const winningItem = useMemo<CaseItem>(() => {
    return {
      id: openingResult?.item.id || '',
      name: openingResult?.item.name || '',
      rarity: openingResult?.item.rarity || '',
      image: openingResult?.item.image || '',
      value: openingResult?.item.value || 0,
      chance: 0,
    };
  }, [openingResult]);

  return {
    openingResult,
    winningItem,
    skipAnimation,
    isPending,

    handleOpenCase,
    handleBackToCase,
    handleOpenAgain,
  };
}
