import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { SafeTop } from '@/shared/ui/safe-top';
import { SearchField } from '@/shared/ui/search-field';
import { Text } from '@/shared/ui/text';

export function ExploreHeader() {
    const router = useRouter();

    return (
        <View>
            <SafeTop variant="large-title" />
            <Text
                role="heading"
                aria-level={1}
                className="text-display px-4 font-semibold"
            >
                Explore
            </Text>
            <FeatureGate name="search">
                <SearchField
                    className="mx-4 mt-4 h-12 px-4"
                    placeholder="Fighters, events, organizations"
                    onPress={() => router.push(routes.search)}
                />
            </FeatureGate>
        </View>
    );
}
