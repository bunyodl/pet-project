import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function OrDivider() {
    return (
        <View className="flex-row items-center gap-3">
            <View className="bg-border h-px flex-1" />
            <Text className="text-caption text-text-muted">or</Text>
            <View className="bg-border h-px flex-1" />
        </View>
    );
}
