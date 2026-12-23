import type { WrappedYear } from '@/shared/api/mock/wrapped/wrapped';

import { WRAPPED_STAT_COPY as COPY } from '../config/wrapped-stats';
import type { WrappedStat } from '../types/wrapped-stat.type';
import { hasAccuracy, hasRank, hasScorecards, hasStreak } from './has-wrapped-data';

export function wrappedStats(year: WrappedYear): WrappedStat[] {
    const stats: (WrappedStat | false)[] = [
        { id: 'picks', value: String(year.summary.picks), label: COPY.picks },
        hasAccuracy(year) && {
            id: 'accuracy',
            value: COPY.percent(year.accuracy.percent),
            label: COPY.right,
        },
        hasStreak(year) && {
            id: 'streak',
            value: String(year.bestStreak.length),
            label: COPY.streak,
        },
        hasRank(year) && {
            id: 'rank',
            value: COPY.top(year.rank.topPercent),
            label: COPY.predictors,
        },
        hasScorecards(year) && {
            id: 'scorecards',
            value: String(year.scorecards.rounds),
            label: COPY.rounds,
        },
    ];

    return stats.filter(stat => stat !== false);
}
