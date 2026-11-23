import { View } from 'react-native';

import type { LiveBout } from '@/shared/api/mock/live-event/live-bout';
import { Text } from '@/shared/ui/text';

export function BoutLine({ bout }: { bout: LiveBout }) {
    return (
        <View className="bg-on-dark/8 flex-row items-center gap-2.5 rounded-md p-3">
            <Text className="text-body text-on-dark flex-1 font-semibold">
                {bout.fighterA}
            </Text>
            <Text className="text-micro text-on-dark-muted font-bold">
                {`ROUND ${bout.round}`}
            </Text>
            <Text className="text-body text-on-dark flex-1 text-right font-semibold">
                {bout.fighterB}
            </Text>
        </View>
    );
}
