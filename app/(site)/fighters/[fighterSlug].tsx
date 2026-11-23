import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { FighterDetailsPage } from '@/views/fighter';

import { SafeTop } from '@/shared/ui/safe-top';

export default function FighterRoute() {
    const { fighterSlug } = useLocalSearchParams<{ fighterSlug: string }>();

    return (
        <View className="flex-1">
            <SafeTop />
            <FighterDetailsPage slug={fighterSlug} />
        </View>
    );
}
