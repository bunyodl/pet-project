import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { FactRow } from '../lib/get-fact-rows';

export function FactList({ rows }: { rows: FactRow[] }) {
    return (
        <View>
            {rows.map(row => (
                <View
                    key={row.label}
                    className="border-divider min-h-11 flex-row items-center justify-between gap-4 border-b py-3"
                >
                    <Text className="text-body text-text-muted">
                        {row.label}
                    </Text>
                    <Text className="text-body text-ink flex-1 text-right font-semibold">
                        {row.value}
                    </Text>
                </View>
            ))}
        </View>
    );
}
