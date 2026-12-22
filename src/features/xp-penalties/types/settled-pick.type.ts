export type PickOutcome = 'exact' | 'winner' | 'wrong';

export interface NightPickInput {
    outcome: PickOutcome;
    underdog: boolean;
    xpEarned: number;
}

export interface SettledPick {
    outcome: PickOutcome;
    underdog: boolean;
    xpChange: number;
    floorProtected: boolean;
}
