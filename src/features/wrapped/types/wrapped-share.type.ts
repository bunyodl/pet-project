import type { WrappedUser } from './wrapped-story.type';

export type WrappedShareBackground = 'navy' | 'ink' | 'blue';

export type WrappedShareStat = 'accuracy' | 'streak' | 'rank' | 'scorecards' | 'identity';

export interface WrappedShareOptions {
    background: WrappedShareBackground;
    hidden: readonly WrappedShareStat[];
}

export interface WrappedShareCardStat {
    id: string;
    value: string;
    label: string;
}

export interface WrappedShareContent {
    title: string;
    name: string;
    user: WrappedUser | null;
    stats: WrappedShareCardStat[];
}
