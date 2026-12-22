import { WRAPPED_SHARE_COPY as COPY } from '../config/wrapped-share';
import type {
    WrappedShareCardStat,
    WrappedShareContent,
    WrappedShareOptions,
    WrappedShareStat,
} from '../types/wrapped-share.type';
import type { WrappedStory } from '../types/wrapped-story.type';

export function shareCardContent(
    { year, user }: WrappedStory,
    { hidden }: WrappedShareOptions,
): WrappedShareContent {
    const shown = (stat: WrappedShareStat) => !hidden.includes(stat);
    const stats: (WrappedShareCardStat & { stat?: WrappedShareStat })[] = [
        { id: 'picks', value: String(year.summary.picks), label: COPY.picks },
        {
            id: 'accuracy',
            stat: 'accuracy',
            value: COPY.percent(year.accuracy.percent),
            label: COPY.right,
        },
        {
            id: 'streak',
            stat: 'streak',
            value: String(year.bestStreak.length),
            label: COPY.streak,
        },
        {
            id: 'rank',
            stat: 'rank',
            value: COPY.top(year.rank.topPercent),
            label: COPY.predictors,
        },
        {
            id: 'scorecards',
            stat: 'scorecards',
            value: String(year.scorecards.rounds),
            label: COPY.rounds,
        },
    ];
    const identity = shown('identity');

    return {
        title: year.title?.name ?? COPY.fallbackTitle(year.year),
        name: identity ? user.name : COPY.anonymous,
        user: identity ? user : null,
        stats: stats
            .filter(entry => entry.stat === undefined || shown(entry.stat))
            .map(({ id, value, label }) => ({ id, value, label })),
    };
}
