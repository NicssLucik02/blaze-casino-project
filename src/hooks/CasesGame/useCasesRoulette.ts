import { useState, useEffect, useRef } from 'react';
import type { CaseItem } from '@/types/caseTypes';

interface UseCaseRouletteProps {
  items: CaseItem[];
  winningItem: CaseItem | null;
  skipAnimation?: boolean;
  onAnimationComplete?: () => void;
}

interface UseCaseRouletteReturn {
  rouletteRef: React.RefObject<HTMLDivElement>;
  rouletteItems: CaseItem[];
  isAnimating: boolean;
  showResult: boolean;
  handleSkip: () => void;
}

function generateRouletteItems(
  items: CaseItem[],
  winningItem: CaseItem,
  itemsCount: number = 60,
  winningIndex: number = 50
): CaseItem[] {
  const generatedItems: CaseItem[] = [];

  for (let i = 0; i < itemsCount; i++) {
    if (i === winningIndex) {
      generatedItems.push(winningItem);
    } else {
      const randomItem = items[Math.floor(Math.random() * items.length)];
      generatedItems.push(randomItem);
    }
  }

  return generatedItems;
}

export function useCaseRoulette({
  items,
  winningItem,
  skipAnimation = false,
  onAnimationComplete,
}: UseCaseRouletteProps): UseCaseRouletteReturn {
  const [isAnimating, setIsAnimating] = useState(false);
  const [internalShowResult, setInternalShowResult] = useState(skipAnimation);

  const [rouletteItems] = useState<CaseItem[]>(() => {
    if (!winningItem) return [];
    return generateRouletteItems(items, winningItem);
  });

  const rouletteRef = useRef<HTMLDivElement>(null);

  const WINNING_INDEX = 50;
  const ITEM_WIDTH = 160;
  const ANIMATION_DURATION = 6000;
  const ANIMATION_DELAY = 300;

  const showResult = skipAnimation || internalShowResult;

  useEffect(() => {
    if (skipAnimation) {
      onAnimationComplete?.();
    }
  }, [skipAnimation, onAnimationComplete]);

  useEffect(() => {
    if (skipAnimation) return;
    if (rouletteItems.length === 0 || isAnimating || showResult) return;

    const timer = setTimeout(() => {
      setIsAnimating(true);
    }, ANIMATION_DELAY);

    return () => clearTimeout(timer);
  }, [
    rouletteItems.length,
    isAnimating,
    showResult,
    skipAnimation,
    ANIMATION_DELAY,
  ]);

  useEffect(() => {
    if (!isAnimating || !rouletteRef.current) return;

    const containerWidth = rouletteRef.current.parentElement?.offsetWidth || 0;
    const centerOffset = containerWidth / 2 - ITEM_WIDTH / 2;
    const finalPosition = -(WINNING_INDEX * ITEM_WIDTH - centerOffset);

    rouletteRef.current.style.transition = `transform ${
      ANIMATION_DURATION / 1000
    }s cubic-bezier(0.15, 0.75, 0.35, 1)`;
    rouletteRef.current.style.transform = `translateX(${finalPosition}px)`;

    const timer = setTimeout(() => {
      setIsAnimating(false);
      setInternalShowResult(true);
      onAnimationComplete?.();
    }, ANIMATION_DURATION);

    return () => clearTimeout(timer);
  }, [
    isAnimating,
    WINNING_INDEX,
    ITEM_WIDTH,
    ANIMATION_DURATION,
    onAnimationComplete,
  ]);

  const handleSkip = () => {
    if (!isAnimating || !rouletteRef.current) return;

    const containerWidth = rouletteRef.current.parentElement?.offsetWidth || 0;
    const centerOffset = containerWidth / 2 - ITEM_WIDTH / 2;
    const finalPosition = -(WINNING_INDEX * ITEM_WIDTH - centerOffset);

    rouletteRef.current.style.transition = 'none';
    rouletteRef.current.style.transform = `translateX(${finalPosition}px)`;

    setIsAnimating(false);
    setInternalShowResult(true);
    onAnimationComplete?.();
  };

  return {
    rouletteRef: rouletteRef as React.RefObject<HTMLDivElement>,
    rouletteItems,
    isAnimating,
    showResult,
    handleSkip,
  };
}
