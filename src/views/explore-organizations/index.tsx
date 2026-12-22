import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import {
    ExploreOrganizationsList,
    useOrganizationsTotal,
} from '@/widgets/explore-organizations-list';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { SearchField } from '@/shared/ui/search-field';

import { getSearchLabel } from './lib/get-search-label';

export function ExploreOrganizationsView() {
    const router = useRouter();
    const { guard, sheetProps } = useAuthGate();
    const total = useOrganizationsTotal();

    return (
        <ScreenEnter>
            <ScreenHeader
                title="Organizations"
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
            <ExploreOrganizationsList guard={guard} />
            <AuthGateSheet {...sheetProps} />
        </ScreenEnter>
    );
}
