import type { ComponentType } from 'react';

import type { WrappedYear } from '@/shared/api/mock/wrapped/wrapped';

import type { WrappedStory } from './wrapped-story.type';

export type WrappedSlideProps = WrappedStory & { slide: number };

export type WrappedFooterProps = WrappedSlideProps & {
    onNext: () => void;
    onRestart: () => void;
};

export interface WrappedSlide {
    slide: number;
    Content: ComponentType<WrappedSlideProps>;
    Footer?: ComponentType<WrappedFooterProps>;
    hasData: (year: WrappedYear) => boolean;
}

export type SlideStep =
    | { to: 'slide'; slide: number }
    | { to: 'invite' }
    | { to: 'share' }
    | { to: 'close' };

export type EntranceKind = 'rise' | 'pop' | 'grow' | 'growy';
