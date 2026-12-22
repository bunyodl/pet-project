import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { MethodCount } from '../lib/get-record-summary';

export function MethodCounts({ methods }: { methods: MethodCount[] }) {
    return (
        <View className="flex-row gap-5">
            {methods.map(method => (
                <View
                    key={method.key}
                    className="flex-row items-center gap-1.5"
                >
                    <View
                        aria-hidden
                        className={cn('size-2 rounded-full', method.fill)}
                    />
                    <Text className="text-caption text-text-muted">
                        <Text className="text-caption text-ink font-semibold">
                            {method.count}
                        </Text>
                        {` ${method.label}`}
                    </Text>
                </View>
            ))}
        </View>
    );
}
