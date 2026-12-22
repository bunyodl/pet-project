import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { SearchField } from '@/shared/ui/search-field';

export function HomeSearch() {
    const router = useRouter();

    return (
        <FeatureGate name="search">
            <View className="px-4 pt-5">
                <SearchField
                    placeholder="Search fighters, events, organizations"
                    onPress={() => router.push(routes.explore.index)}
                />
            </View>
        </FeatureGate>
    );
}
