export type WrappedStatId = 'picks' | 'accuracy' | 'streak' | 'rank' | 'scorecards';

export interface WrappedStat {
    id: WrappedStatId;
    value: string;
    label: string;
}
