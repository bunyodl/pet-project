import type { ReactElement } from 'react';
import type { RefreshControlProps } from 'react-native';

import { LeaderboardList } from '@/widgets/leaderboard-list';
import { LeaderboardPodium } from '@/widgets/leaderboard-podium';

import type { Leaderboard } from '@/shared/api/mock/season-leaderboard/leaderboard';

import { PODIUM_SIZE } from '../config/leaderboard-config';
import { formatBoardValue } from '../lib/format-board-value';
import { toListEntries } from '../lib/to-list-entries';
import { LeaderboardEmpty } from './leaderboard-empty';

interface LeaderboardContentProps {
    leaderboard: Leaderboard;
    refreshControl: ReactElement<RefreshControlProps>;
}

export function LeaderboardContent({ leaderboard, refreshControl }: LeaderboardContentProps) {
    const { board, entries } = leaderboard;
    if (entries.length === 0) {
        return <LeaderboardEmpty />;
    }

    const podium = entries.slice(0, PODIUM_SIZE).map(entry => ({
        userId: entry.userId,
        rank: entry.rank,
        name: entry.displayName,
        valueLabel: formatBoardValue(board, entry.value),
    }));

    return (
        <LeaderboardList
            entries={toListEntries(board, entries.slice(PODIUM_SIZE))}
            header={<LeaderboardPodium entries={podium} />}
            refreshControl={refreshControl}
        />
    );
}
