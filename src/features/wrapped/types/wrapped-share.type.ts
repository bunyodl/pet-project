import type { WrappedUser } from './wrapped-story.type';

export type WrappedShareBackground = 'navy' | 'ink' | 'blue';

export type WrappedShareStat =
    | 'accuracy'
    | 'streak'
    | 'rank'
    | 'scorecards'
    | 'identity';

export type WrappedShareOptions = {
    background: WrappedShareBackground;
    hidden: readonly WrappedShareStat[];
};

export type WrappedShareCardStat = {
    id: string;
    value: string;
    label: string;
};

export type WrappedShareContent = {
    title: string;
    name: string;
    user: WrappedUser | null;
    stats: WrappedShareCardStat[];
};
