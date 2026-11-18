/**
 * Types for the fighter details card statistics feature.
 */

export type StatsTab = 'wins' | 'losses';

export interface DisciplineOption {
    value: string;
    label: string;
    discipline: string;
    isPro: boolean;
}
