import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { OrganizationDetailsPage } from '@/views/organization';

import { SafeTop } from '@/shared/ui/safe-top';

export default function OrganizationRoute() {
    const { organizationSlug } = useLocalSearchParams<{
        organizationSlug: string;
    }>();

    return (
        <View className="flex-1">
            <SafeTop />
            <OrganizationDetailsPage slug={organizationSlug} />
        </View>
    );
}
