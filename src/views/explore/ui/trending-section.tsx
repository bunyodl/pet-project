import { View } from 'react-native';

import { useFeature } from '@/shared/hooks/use-feature';
import { Skeleton } from '@/shared/ui/skeleton';

import { TRENDING_SKELETON_ROWS } from '../config/explore-config';
import { useTrendingSearches } from '../model/hooks/use-trending-searches';
import { SectionTitle } from './section-title';
import { TrendingRow } from './trending-row';

export function TrendingSection() {
    const search = useFeature('search');
    const trending = useFeature('trending');
    const { data, isPending } = useTrendingSearches();

    if (!search.enabled || !trending.enabled) {
        return null;
    }
    if (!isPending && !data?.length) {
        return null;
    }

    return (
        <View className="px-4 pt-8">
            <View className="pb-1">
                <SectionTitle title="Trending Searches" />
            </View>
            {data
                ? data.map(text => <TrendingRow key={text} text={text} />)
                : TRENDING_SKELETON_ROWS.map(row => (
                      <Skeleton key={row} className="my-4 h-5 rounded-xs" />
                  ))}
        </View>
    );
}
