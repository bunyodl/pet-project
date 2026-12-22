import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function StatTile({ label, value }: { label: string; value: string }) {
    return (
        <View className="bg-surface flex-1 gap-0.5 rounded-lg p-3">
            <Text className="text-micro text-text-muted" numberOfLines={1}>
                {label}
            </Text>
            <Text className="font-display text-ink text-[20px] leading-[1.2]">
                {value}
            </Text>
        </View>
    );
}
