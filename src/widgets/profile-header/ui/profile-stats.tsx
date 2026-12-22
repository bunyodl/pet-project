import { View } from 'react-native';

import { useProfileStats } from '../model/hooks/use-profile-stats';
import { StatColumn } from './stat-column';

export function ProfileStats() {
    const stats = useProfileStats();
    if (stats.length === 0) return null;

    return (
        <View className="bg-surface mx-4 mt-6 flex-row rounded-xl py-4">
            {stats.map(stat => (
                <StatColumn
                    key={stat.key}
                    label={stat.label}
                    value={stat.value}
                />
            ))}
        </View>
    );
}
