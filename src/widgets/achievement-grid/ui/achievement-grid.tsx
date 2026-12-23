import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import { groupEntries } from '../lib/group-entries';
import { groupTitle } from '../lib/group-title';
import { AchievementGroup } from './achievement-group';

interface AchievementGridProps {
    entries: AchievementEntry[];
    hiddenLeft: number;
    hiddenTotal: number;
    onSelect: (id: string, opener: FocusTarget) => void;
}

export function AchievementGrid({
    entries,
    hiddenLeft,
    hiddenTotal,
    onSelect,
}: AchievementGridProps) {
    return (
        <>
            {groupEntries(entries).map(group => (
                <AchievementGroup
                    key={group.category}
                    title={groupTitle(group.category, hiddenLeft, hiddenTotal)}
                    rows={group.rows}
                    onSelect={onSelect}
                />
            ))}
        </>
    );
}
