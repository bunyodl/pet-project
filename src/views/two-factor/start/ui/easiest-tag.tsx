import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function EasiestTag() {
    return (
        <View className="bg-primary h-5 justify-center rounded-[5px] px-[7px]">
            <Text className="text-on-dark text-[10px] leading-none font-bold">
                EASIEST
            </Text>
        </View>
    );
}
