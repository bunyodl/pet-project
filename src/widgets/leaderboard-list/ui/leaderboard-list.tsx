import { FlashList } from '@shopify/flash-list';
import type { ReactElement } from 'react';

import type { LeaderboardListEntry } from '../types/leaderboard-list-entry.type';
import { LeaderboardRow } from './leaderboard-row';
import { TopFiveHundredNote } from './top-five-hundred-note';

type LeaderboardListProps = {
    entries: LeaderboardListEntry[];
    header: ReactElement;
    refreshing: boolean;
    onRefresh: () => void;
};

type ListItem =
    | { kind: 'header'; key: string }
    | { kind: 'row'; key: string; entry: LeaderboardListEntry };

export function LeaderboardList({
    entries,
    header,
    refreshing,
    onRefresh,
}: LeaderboardListProps) {
    const items: ListItem[] = [
        { kind: 'header', key: 'header' },
        ...entries.map(
            (entry): ListItem => ({ kind: 'row', key: entry.userId, entry }),
        ),
    ];

    return (
        <FlashList
            data={items}
            keyExtractor={item => item.key}
            getItemType={item => item.kind}
            renderItem={({ item }) =>
                item.kind === 'header' ? (
                    header
                ) : (
                    <LeaderboardRow entry={item.entry} />
                )
            }
            ListFooterComponent={TopFiveHundredNote}
            refreshing={refreshing}
            onRefresh={onRefresh}
        />
    );
}
