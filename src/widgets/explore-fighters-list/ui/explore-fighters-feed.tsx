import { FlashList } from '@shopify/flash-list';
import { RefreshControl, View } from 'react-native';

import type { FollowGuard } from '@/features/follow';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';

import type { useExploreFighters } from '../model/hooks/use-explore-fighters';
import { ExploreFighterRow } from './explore-fighter-row';
import { ExploreFightersEmpty } from './explore-fighters-empty';
import { ExploreFightersFooter } from './explore-fighters-footer';

interface ExploreFightersFeedProps {
    fighters: ReturnType<typeof useExploreFighters>;
    guard: FollowGuard;
}

export function ExploreFightersFeed({ fighters, guard }: ExploreFightersFeedProps) {
    const endReached = useListEndReached(fighters);

    return (
        <FlashList
            data={fighters.items}
            keyExtractor={item => item.slug}
            renderItem={({ item }) => (
                <View className="px-4">
                    <ExploreFighterRow fighter={item} guard={guard} />
                </View>
            )}
            ListEmptyComponent={
                <ExploreFightersEmpty
                    errorMessage={fighters.errorMessage}
                    offline={fighters.offline}
                    filtering={fighters.filtering}
                    onRetry={fighters.retry}
                />
            }
            ListFooterComponent={<ExploreFightersFooter loading={fighters.isFetchingNextPage} />}
            {...endReached}
            refreshControl={
                <RefreshControl
                    refreshing={fighters.refreshing}
                    onRefresh={fighters.onRefresh}
                    tintColorClassName="accent-primary"
                    colorsClassName="accent-primary"
                />
            }
        />
    );
}
