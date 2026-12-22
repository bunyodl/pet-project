import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { buildStatRows } from '@/features/score-round';

import type { FightRoundStats } from '@/shared/api/mock/round-stats/round-stats';
import { FilterChips } from '@/shared/ui/filter-chips';

import {
    FIGHT_STAT_KEYS,
    FULL_FIGHT,
    STATS_FADE_IN,
    STATS_FADE_OUT,
} from '../config/fight-stats';
import { buildStatChips } from '../lib/build-stat-chips';
import { selectRoundStats } from '../lib/select-round-stats';
import { FightStatsHeading } from './fight-stats-heading';
import { FightStatsPending } from './fight-stats-pending';
import { FightStatsRows } from './fight-stats-rows';

type FightStatsContentProps = {
    stats: FightRoundStats;
    live: boolean;
};

export function FightStatsContent({ stats, live }: FightStatsContentProps) {
    const [selected, setSelected] = useState(FULL_FIGHT);
    const shown = selectRoundStats(stats, selected);

    return (
        <View className="gap-2.5">
            <FightStatsHeading />
            <FilterChips
                options={buildStatChips(stats.endedRounds, live)}
                value={selected}
                onValueChange={setSelected}
            />
            <Animated.View
                key={selected}
                entering={STATS_FADE_IN}
                exiting={STATS_FADE_OUT}
                className="mx-4"
            >
                {shown ? (
                    <FightStatsRows
                        rows={buildStatRows(shown, FIGHT_STAT_KEYS)}
                    />
                ) : (
                    <FightStatsPending />
                )}
            </Animated.View>
        </View>
    );
}
