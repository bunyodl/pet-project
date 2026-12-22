import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { MethodCount } from '../lib/get-record-summary';

export function MethodCounts({ methods }: { methods: MethodCount[] }) {
    return (
        <View className="flex-row gap-2">
            {methods.map(method => (
                <View key={method.key} className="flex-1 gap-0.5">
                    <Text className="text-section text-ink font-bold">
                        {method.count}
                    </Text>
                    <Text className="text-caption text-text-muted">
                        {method.label}
                    </Text>
                </View>
            ))}
        </View>
    );
}
