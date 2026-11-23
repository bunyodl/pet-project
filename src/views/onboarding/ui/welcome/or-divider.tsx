import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function OrDivider() {
    return (
        <View className="my-1.5 flex-row items-center gap-3">
            <View className="bg-border h-px flex-1" />
            <Text className="text-text-muted text-[13px] leading-[1.21]">
                or
            </Text>
            <View className="bg-border h-px flex-1" />
        </View>
    );
}
