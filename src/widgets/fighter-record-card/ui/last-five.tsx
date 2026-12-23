import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { LAST_FIVE_STYLE } from '../config/record-segments';
import type { LastResult } from '../lib/get-last-five';

export function LastFive({ results }: { results: LastResult[] }) {
    return (
        <View className="flex-row items-center gap-2">
            <Text className="text-caption text-text-muted mr-1">Last 5</Text>
            {results.map(item => (
                <View
                    key={item.id}
                    className={cn(
                        'size-8 items-center justify-center rounded-full',
                        LAST_FIVE_STYLE[item.result].circle,
                    )}
                >
                    <Text
                        className={cn('text-caption font-bold', LAST_FIVE_STYLE[item.result].text)}
                    >
                        {item.result}
                    </Text>
                </View>
            ))}
        </View>
    );
}
