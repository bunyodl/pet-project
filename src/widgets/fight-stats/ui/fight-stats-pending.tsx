import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function FightStatsPending() {
    return (
        <View className="border-border rounded-lg border border-dashed p-4.5">
            <Text className="text-body-sm text-text-muted text-center">
                Stats for this round aren’t in yet. You can still score it from
                what you saw.
            </Text>
        </View>
    );
}
