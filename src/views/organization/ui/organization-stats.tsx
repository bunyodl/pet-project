import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { OrganizationStat } from '../lib/get-stats';

export function OrganizationStats({ stats }: { stats: OrganizationStat[] }) {
    if (stats.length === 0) return null;

    return (
        <View className="border-divider mx-4 mt-5 flex-row border-y">
            {stats.map(stat => (
                <View
                    key={stat.label}
                    accessible
                    aria-label={`${stat.value} ${stat.label}`}
                    className="flex-1 items-center gap-0.5 py-4"
                >
                    <Text className="font-display text-section text-ink">
                        {stat.value}
                    </Text>
                    <Text className="text-micro text-text-muted">
                        {stat.label}
                    </Text>
                </View>
            ))}
        </View>
    );
}
