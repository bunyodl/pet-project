import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { FactRow } from '../lib/get-fact-rows';

export function FactList({ rows }: { rows: FactRow[] }) {
    return (
        <View className="flex-row flex-wrap justify-between gap-y-5">
            {rows.map(row => (
                <View key={row.label} className="w-[47%] gap-1">
                    <Text className="text-caption text-text-muted">
                        {row.label}
                    </Text>
                    <Text className="text-body-lg text-ink font-semibold">
                        {row.value}
                    </Text>
                </View>
            ))}
        </View>
    );
}
