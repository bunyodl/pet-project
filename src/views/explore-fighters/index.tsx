import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import {
    ExploreFightersList,
    useFightersTotal,
} from '@/widgets/explore-fighters-list';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { SearchField } from '@/shared/ui/search-field';

import { getSearchLabel } from './lib/get-search-label';

export function ExploreFightersView() {
    const router = useRouter();
    const { guard, sheetProps } = useAuthGate();
    const total = useFightersTotal();

    return (
        <ScreenEnter>
            <ScreenHeader
                title="Fighters"
                className="px-4"
                onBack={() => router.navigate(routes.explore.index)}
            />
            <FeatureGate name="search">
                <View className="px-4 pt-3.5">
                    <SearchField
                        placeholder={getSearchLabel(total)}
                        onPress={() => router.push(routes.search)}
                    />
                </View>
            </FeatureGate>
            <ExploreFightersList guard={guard} />
            <AuthGateSheet {...sheetProps} />
        </ScreenEnter>
    );
}
