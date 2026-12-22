import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function LevelLineRow({ left, right }: { left: string; right: string }) {
    return (
        <View className="flex-row justify-between gap-3">
            <Text className="text-micro text-text-muted font-medium">
                {left}
            </Text>
            <Text className="text-micro text-text-muted font-medium">
                {right}
            </Text>
        </View>
    );
}
