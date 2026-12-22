import { FlashList } from '@shopify/flash-list';
import type { ReactElement } from 'react';
import type { RefreshControlProps } from 'react-native';

import type { LeaderboardListEntry } from '../types/leaderboard-list-entry.type';
import { LeaderboardRow } from './leaderboard-row';
import { TopFiveHundredNote } from './top-five-hundred-note';

type LeaderboardListProps = {
    entries: LeaderboardListEntry[];
    header: ReactElement;
    refreshControl: ReactElement<RefreshControlProps>;
};

export function LeaderboardList({
    entries,
    header,
    refreshControl,
}: LeaderboardListProps) {
    return (
        <FlashList
            data={entries}
            keyExtractor={entry => entry.userId}
            renderItem={({ item }) => <LeaderboardRow entry={item} />}
            ListHeaderComponent={header}
            ListFooterComponent={TopFiveHundredNote}
            refreshControl={refreshControl}
        />
    );
}
