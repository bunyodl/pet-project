import type { ReactNode } from 'react';

export interface RiskRowPick {
    underdog: boolean;
    minXp: number;
    maxXp: number;
}

export type RiskRowSlot = (pick: RiskRowPick) => ReactNode;
