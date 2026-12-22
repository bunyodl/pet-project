export type StatKey =
    | 'knockdowns'
    | 'sigStrikes'
    | 'sigStrikesLanded'
    | 'takedowns'
    | 'submissionAttempts'
    | 'reversals'
    | 'controlTime';

export interface StatRow {
    key: StatKey;
    label: string;
    left: number;
    right: number;
    leftText: string;
    rightText: string;
}
