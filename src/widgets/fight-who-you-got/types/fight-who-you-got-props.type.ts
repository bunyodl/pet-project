export interface FightSplit {
    leftPercent: number;
    rightPercent: number;
    totalPicks: number;
}

export type FightSplitStatus = 'pending' | 'error' | 'ready';

export interface FightWhoYouGotProps {
    fighterNames: readonly [string, string];
    split: FightSplit | null;
    splitStatus: FightSplitStatus;
    onRetrySplit: () => void;
    lockAt: number | null;
    now: number;
    canPredict: boolean;
    onPredict?: () => void;
}
