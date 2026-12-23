import { WRAPPED_SHARE_COPY as COPY } from '../config/wrapped-share';
import { WRAPPED_STAT_COPY } from '../config/wrapped-stats';
import type { WrappedShareContent, WrappedShareOptions } from '../types/wrapped-share.type';
import type { WrappedStory } from '../types/wrapped-story.type';
import { wrappedStats } from './wrapped-stats';

export function shareCardContent(
    { year, user }: WrappedStory,
    { hidden }: WrappedShareOptions,
): WrappedShareContent {
    const identity = !hidden.includes('identity');

    return {
        title: year.title?.name ?? COPY.fallbackTitle(year.year),
        name: identity ? user.name : COPY.anonymous,
        user: identity ? user : null,
        stats: wrappedStats(year)
            .filter(stat => !hidden.some(off => off === stat.id))
            .map(stat =>
                stat.id === 'accuracy' ? { ...stat, label: WRAPPED_STAT_COPY.picksRight } : stat,
            ),
    };
}
