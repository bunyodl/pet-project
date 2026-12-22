import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { RefreshControl, View } from 'react-native';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { routes } from '@/shared/config/routes';
import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { Spinner } from '@/shared/ui/spinner';

import { NO_MORE_PAGES } from '../config/picks-config';
import { useMyPicks } from '../model/hooks/use-my-picks';
import { PickRow } from './pick-row';
import { PicksEmpty } from './picks-empty';
import { PicksTabs } from './picks-tabs';
import { ScorecardRow } from './scorecard-row';

type MyPredictionsPicksProps = {
    header: ReactNode;
    refetchHeader: () => Promise<unknown>;
};

export function MyPredictionsPicks({
    header,
    refetchHeader,
}: MyPredictionsPicksProps) {
    const router = useRouter();
    const picks = useMyPicks(refetchHeader);
    const predictSheet = usePredictSheet();
    const { settings } = usePredictionSettings();
    const endReached = useListEndReached(picks.endReached ?? NO_MORE_PAGES);

    return (
        <>
            <FlashList
                data={picks.items}
                keyExtractor={item => item.key}
                getItemType={item => item.kind}
                contentContainerClassName="pb-8"
                ListHeaderComponent={
                    <View>
                        {header}
                        <PicksTabs
                            tab={picks.tab}
                            tabs={picks.tabs}
                            onChange={picks.setTab}
                        />
                    </View>
                }
                renderItem={({ item }) => (
                    <View className="px-4">
                        {item.kind === 'card' ? (
                            <ScorecardRow
                                card={item.card}
                                eventName={item.eventName}
                            />
                        ) : (
                            <PickRow
                                row={item.row}
                                onPress={() =>
                                    picks.tab === 'active'
                                        ? predictSheet.open({
                                              fightId: item.row.fightId,
                                          })
                                        : router.push(
                                              routes.fight(
                                                  String(item.row.fightId),
                                              ),
                                          )
                                }
                            />
                        )}
                    </View>
                )}
                ListEmptyComponent={
                    <PicksEmpty
                        tab={picks.tab}
                        status={picks.status}
                        onRetry={picks.retry}
                    />
                }
                ListFooterComponent={
                    picks.endReached?.isFetchingNextPage ? (
                        <View className="items-center py-4">
                            <Spinner />
                        </View>
                    ) : null
                }
                {...endReached}
                refreshControl={
                    <RefreshControl
                        refreshing={picks.refreshing}
                        onRefresh={picks.onRefresh}
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            />
            <PredictSheet {...predictSheet.sheetProps} settings={settings} />
        </>
    );
}
