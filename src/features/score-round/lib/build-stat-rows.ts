import type {
    FighterRoundStats,
    RoundStats,
} from '@/shared/api/mock/round-stats/round-stats';

import type { StatKey, StatRow } from '../types/stat-row.type';
import { formatControlTime } from './format-control-time';

type StatDefinition = {
    label: string;
    value: (stats: FighterRoundStats) => number;
    text: (stats: FighterRoundStats) => string;
};

const STATS: Record<StatKey, StatDefinition> = {
    knockdowns: {
        label: 'Knockdowns',
        value: stats => stats.knockdowns,
        text: stats => String(stats.knockdowns),
    },
    sigStrikes: {
        label: 'Sig. strikes',
        value: stats => stats.sigStrikesLanded,
        text: stats => `${stats.sigStrikesLanded}/${stats.sigStrikesAttempted}`,
    },
    sigStrikesLanded: {
        label: 'Sig. strikes',
        value: stats => stats.sigStrikesLanded,
        text: stats => String(stats.sigStrikesLanded),
    },
    takedowns: {
        label: 'Takedowns',
        value: stats => stats.takedownsLanded,
        text: stats => `${stats.takedownsLanded}/${stats.takedownsAttempted}`,
    },
    submissionAttempts: {
        label: 'Sub. attempts',
        value: stats => stats.submissionAttempts,
        text: stats => String(stats.submissionAttempts),
    },
    reversals: {
        label: 'Reversals',
        value: stats => stats.reversals,
        text: stats => String(stats.reversals),
    },
    controlTime: {
        label: 'Control time',
        value: stats => stats.controlSeconds,
        text: stats => formatControlTime(stats.controlSeconds),
    },
};

export function buildStatRows(
    { left, right }: Pick<RoundStats, 'left' | 'right'>,
    keys: readonly StatKey[],
): StatRow[] {
    return keys.map(key => {
        const { label, value, text } = STATS[key];
        return {
            key,
            label,
            left: value(left),
            right: value(right),
            leftText: text(left),
            rightText: text(right),
        };
    });
}
