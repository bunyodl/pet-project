import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { LastResult } from '../lib/get-last-five';

const STYLE = {
    W: { circle: 'bg-win-bg', text: 'text-win' },
    L: { circle: 'bg-loss-bg', text: 'text-loss' },
    D: { circle: 'bg-surface', text: 'text-text-secondary' },
    NC: { circle: 'bg-surface', text: 'text-text-secondary' },
} as const;

export function LastFive({ results }: { results: LastResult[] }) {
    return (
        <View className="flex-row items-center gap-2">
            <Text className="text-caption text-text-muted mr-1">Last 5</Text>
            {results.map(item => (
                <View
                    key={item.id}
                    className={cn(
                        'size-8 items-center justify-center rounded-full',
                        STYLE[item.result].circle,
                    )}
                >
                    <Text
                        className={cn(
                            'text-caption font-bold',
                            STYLE[item.result].text,
                        )}
                    >
                        {item.result}
                    </Text>
                </View>
            ))}
        </View>
    );
}
