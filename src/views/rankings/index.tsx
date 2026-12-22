import { RefreshControl, View } from 'react-native';

import { RankingsHeader } from '@/widgets/rankings-header';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { FilterChips } from '@/shared/ui/filter-chips';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { Text } from '@/shared/ui/text';

import { WEIGHT_CLASS_OPTIONS } from './config/rankings-config';
import { formatCaption } from './lib/format-caption';
import { useRankings } from './model/hooks/use-rankings';
import { useWeightClass } from './model/hooks/use-weight-class';
import { RankingsContent } from './ui/rankings-content';

export function RankingsView() {
    const { weightClass, selectWeightClass } = useWeightClass();
    const rankings = useRankings(weightClass);
    const { refreshing, onRefresh } = usePullToRefresh(rankings.refetch);

    return (
        <ScreenEnter>
            <RankingsHeader active="fighters" />
            <Text className="text-body-sm text-text-muted mt-3 px-4">
                {formatCaption(rankings.data?.updatedAt)}
            </Text>
            <View className="mt-4">
                <FilterChips
                    options={WEIGHT_CLASS_OPTIONS}
                    value={weightClass}
                    onValueChange={selectWeightClass}
                />
            </View>
            <RankingsContent
                ranking={rankings.data}
                isError={rankings.isError}
                onRetry={rankings.refetch}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            />
        </ScreenEnter>
    );
}
