import { useState } from 'react';
import { View } from 'react-native';

import { AchievementGrid } from '@/widgets/achievement-grid';

import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { FilterChips } from '@/shared/ui/filter-chips';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import { type AchievementFilter, FILTER_OPTIONS } from '../config/achievements-config';
import { filterEntries } from '../lib/filter-entries';
import { summarizeEntries } from '../lib/summarize-entries';
import { AchievementsError } from './achievements-error';
import { AchievementsSkeleton } from './achievements-skeleton';
import { AchievementsSummary } from './achievements-summary';

interface AchievementsBodyProps {
    entries: AchievementEntry[] | undefined;
    isError: boolean;
    onRetry: () => void;
    onSelect: (id: string, opener: FocusTarget) => void;
}

export function AchievementsBody({ entries, isError, onRetry, onSelect }: AchievementsBodyProps) {
    const [filter, setFilter] = useState<AchievementFilter>('all');
    const summary = entries === undefined ? null : summarizeEntries(entries);

    return (
        <>
            <AchievementsSummary summary={summary} onOpen={onSelect} />
            <View className="mt-4">
                <FilterChips options={FILTER_OPTIONS} value={filter} onValueChange={setFilter} />
            </View>
            {isError ? <AchievementsError onRetry={onRetry} /> : null}
            {summary === null && !isError ? <AchievementsSkeleton /> : null}
            {entries !== undefined && summary !== null ? (
                <AchievementGrid
                    entries={filterEntries(entries, filter)}
                    hiddenLeft={summary.hiddenLeft}
                    hiddenTotal={summary.hiddenTotal}
                    onSelect={onSelect}
                />
            ) : null}
        </>
    );
}
