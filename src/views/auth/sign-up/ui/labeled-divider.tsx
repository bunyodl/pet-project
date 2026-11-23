import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function LabeledDivider({ label }: { label: string }) {
    return (
        <View className="flex-row items-center gap-3">
            <View className="bg-divider h-px flex-1" />
            <Text className="text-caption text-text-muted">{label}</Text>
            <View className="bg-divider h-px flex-1" />
        </View>
    );
}
