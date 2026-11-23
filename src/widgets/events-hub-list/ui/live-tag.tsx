import { View } from 'react-native';

import { PulseDot } from '@/shared/ui/pulse-dot';
import { Text } from '@/shared/ui/text';

export function LiveTag() {
    return (
        <View className="bg-live h-6 flex-row items-center gap-1.5 self-start rounded-md px-2">
            <PulseDot className="bg-on-dark" />
            <Text className="text-micro text-on-dark font-extrabold tracking-[0.5px]">
                LIVE
            </Text>
        </View>
    );
}
