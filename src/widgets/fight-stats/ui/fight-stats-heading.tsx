import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function FightStatsHeading() {
    return (
        <View className="mx-4 flex-row items-baseline justify-between">
            <Text role="heading" className="text-card-title font-semibold">
                Fight Stats
            </Text>
            <Text className="text-micro text-text-muted">
                Official stats · when available
            </Text>
        </View>
    );
}
