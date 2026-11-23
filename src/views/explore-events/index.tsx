import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { ExploreEventsList } from '@/widgets/explore-events-list';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { SearchField } from '@/shared/ui/search-field';

export function ExploreEventsView() {
    const router = useRouter();

    return (
        <ScreenEnter>
            <ScreenHeader
                title="Events"
                className="px-4"
                onBack={() => router.navigate(routes.explore.index)}
            />
            <FeatureGate name="search">
                <View className="px-4 pt-3.5">
                    <SearchField
                        placeholder="Search events, cities, venues"
                        onPress={() => router.push(routes.search)}
                    />
                </View>
            </FeatureGate>
            <ExploreEventsList />
        </ScreenEnter>
    );
}
