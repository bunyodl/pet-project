import type { TierName } from '@/shared/ui/tier-medal';

export interface WrappedSummary {
    picks: number;
    events: number;
}

export interface WrappedPerson {
    name: string;
    initials: string;
}

export interface WrappedBestCall {
    winner: WrappedPerson;
    loser: WrappedPerson;
    method: string;
    eventName: string;
    fansPickedWinnerPercent: number;
    underdogWins: number;
}

export type WrappedFighterGender = 'female' | 'male';

export interface WrappedFighterOfTheYear {
    fighter: WrappedPerson;
    gender: WrappedFighterGender | null;
    timesPicked: number;
    timesRight: number;
    timesPickedAgainst: number;
    record: { wins: number; losses: number };
}

export interface WrappedYear {
    year: number;
    summary: WrappedSummary;
    picksPerMonth: number[];
    busiestMonth: string;
    accuracy: { percent: number; right: number; total: number };
    bestStreak: { length: number; fromMonth: string; toMonth: string };
    bestCall: WrappedBestCall | null;
    fighterOfTheYear: WrappedFighterOfTheYear | null;
    organizationOfTheYear: (WrappedPerson & { events: number }) | null;
    tierJourney: {
        from: TierName;
        to: TierName;
        xpEarned: number;
        next: TierName;
        xpToNext: number;
    };
    scorecards: {
        rounds: number;
        fights: number;
        agreeWithJudgesPercent: number;
        tenEightPercent: number;
        robberyCalls: number;
    };
    rank: {
        topPercent: number;
        predictors: number;
        outPicked: number;
        bestMonthlyRank: number;
        bestMonth: string;
        achievementsUnlocked: number;
        achievementsTotal: number;
    };
    title: { name: string; reason: string } | null;
    otherTitles: string[];
}
