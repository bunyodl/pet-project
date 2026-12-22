import type {
    WrappedShareBackground,
    WrappedShareStat,
} from '../types/wrapped-share.type';

export const WRAPPED_SHARE_CARD_SIZE = { width: 360, height: 640 };

export const WRAPPED_SHARE_PREVIEW_WIDTH = 112;

export const WRAPPED_SHARE_BACKGROUNDS: readonly {
    id: WrappedShareBackground;
    name: string;
    className: string;
}[] = [
    { id: 'navy', name: 'Navy', className: 'bg-navy' },
    { id: 'ink', name: 'Ink', className: 'bg-ink' },
    { id: 'blue', name: 'Blue', className: 'bg-primary-text' },
];

export const WRAPPED_SHARE_STATS: readonly {
    id: WrappedShareStat;
    label: string;
}[] = [
    { id: 'accuracy', label: 'Accuracy' },
    { id: 'streak', label: 'Best streak' },
    { id: 'rank', label: 'Rank among predictors' },
    { id: 'scorecards', label: 'Scorecard stats' },
    { id: 'identity', label: 'My name and photo' },
];

export const WRAPPED_SHARE_COPY = {
    anonymous: 'Greyball fan',
    fallbackTitle: (year: number) => `My ${year} in fights`,
    picks: 'picks',
    right: 'picks right',
    streak: 'best streak',
    predictors: 'of predictors',
    rounds: 'rounds scored',
    percent: (value: number) => `${value}%`,
    top: (percent: number) => `Top ${percent}%`,
    preview: (title: string, name: string) =>
        `Image preview: ${title}, ${name}`,
};
