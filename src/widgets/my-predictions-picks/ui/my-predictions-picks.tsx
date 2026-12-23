import { FlashList } from '@shopify/flash-list';
import type { ReactNode } from 'react';
import { RefreshControl, View } from 'react-native';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';

import { NO_MORE_PAGES } from '../config/picks-config';
import { useMyPicks } from '../model/hooks/use-my-picks';
import { PicksEmpty } from './picks-empty';
import { PicksFooter } from './picks-footer';
import { PicksListRow } from './picks-list-row';
import { PicksTabs } from './picks-tabs';

interface MyPredictionsPicksProps {
    header: ReactNode;
    refetchHeader: () => Promise<unknown>;
}

export function MyPredictionsPicks({ header, refetchHeader }: MyPredictionsPicksProps) {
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
                        <PicksTabs tab={picks.tab} tabs={picks.tabs} onChange={picks.setTab} />
                    </View>
                }
                renderItem={({ item }) => (
                    <PicksListRow
                        item={item}
                        tab={picks.tab}
                        onPredict={fightId => predictSheet.open({ fightId })}
                    />
                )}
                ListEmptyComponent={
                    <PicksEmpty tab={picks.tab} status={picks.status} onRetry={picks.retry} />
                }
                ListFooterComponent={picks.endReached?.isFetchingNextPage ? <PicksFooter /> : null}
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
