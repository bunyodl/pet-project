import type { FocusTarget } from '@/shared/ui/overlay-layer';

export interface FightSplit {
    leftPercent: number;
    rightPercent: number;
    totalPicks: number;
}

export type FightSplitStatus = 'pending' | 'error' | 'ready';

export interface FightWhoYouGotProps {
    fighterNames: readonly [string, string];
    split: FightSplit | null;
    blind: boolean;
    splitStatus: FightSplitStatus;
    onRetrySplit: () => void;
    lockAt: number | null;
    locked: boolean;
    now: number;
    canPredict: boolean;
    onPredict?: (opener: FocusTarget) => void;
}
