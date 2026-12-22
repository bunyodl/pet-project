import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { LastResult } from '../lib/get-last-five';

const FILL = {
    W: 'bg-win',
    L: 'bg-loss',
    D: 'bg-control-off',
    NC: 'bg-control-off',
} as const;

export function LastFive({ results }: { results: LastResult[] }) {
    return (
        <View className="gap-2">
            <Text className="text-micro text-text-muted font-semibold uppercase">
                Last 5
            </Text>
            <View
                role="list"
                aria-label={`Last ${results.length} fights: ${results.map(item => item.result).join(', ')}`}
                className="flex-row gap-2"
            >
                {results.map(item => (
                    <View
                        key={item.id}
                        className={cn(
                            'size-8 items-center justify-center rounded-full',
                            FILL[item.result],
                        )}
                    >
                        <Text className="text-micro text-on-dark font-bold">
                            {item.result}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}
