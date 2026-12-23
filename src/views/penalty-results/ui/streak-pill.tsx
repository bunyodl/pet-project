import Flame from 'lucide-react-native/icons/flame';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function StreakPill({ streak }: { streak: number }) {
    return (
        <View className="border-border rounded-pill h-7 flex-row items-center gap-1 border px-2.5">
            <Icon as={Flame} className="text-ink size-[13px]" strokeWidth={2} />
            <Text className="text-micro text-ink font-semibold">
                {`${String(streak)} win streak`}
            </Text>
        </View>
    );
}
