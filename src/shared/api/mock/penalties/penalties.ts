import type { TierName } from '@/shared/ui/tier-medal';

export type PenaltyPickOutcome = 'exact' | 'winner' | 'wrong';

export interface PenaltyNightPick {
    id: string;
    initials: string;
    bout: string;
    pick: string;
    underdog: boolean;
    outcome: PenaltyPickOutcome;
    xpEarned: number;
}

export interface PenaltyNight {
    eventName: string;
    xpBefore: number;
    picks: PenaltyNightPick[];
}

export interface PenaltyStanding {
    tier: TierName;
    level: number;
    totalXp: number;
    levelStartXp: number;
    nextLevelXp: number;
    winStreak: number;
    wins: number;
    losses: number;
    accuracy: number;
}

export interface Penalties {
    standing: PenaltyStanding;
    night: PenaltyNight;
}
