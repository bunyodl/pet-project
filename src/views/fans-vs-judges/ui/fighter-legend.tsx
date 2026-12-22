import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function FighterLegend({
    names: [left, right],
}: {
    names: readonly [string, string];
}) {
    return (
        <View className="mt-3.5 flex-row justify-between">
            <View className="flex-row items-center gap-1.5">
                <View className="bg-primary size-2.5 rounded-full" />
                <Text className="text-caption text-primary-text font-semibold">
                    {left}
                </Text>
            </View>
            <View className="flex-row items-center gap-1.5">
                <Text className="text-caption text-ink font-semibold">
                    {right}
                </Text>
                <View className="bg-ink size-2.5 rounded-full" />
            </View>
        </View>
    );
}
