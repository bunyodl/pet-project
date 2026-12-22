import { View } from 'react-native';

import { formatXp } from '@/features/xp-penalties';

import type { PenaltyStanding } from '@/shared/api/mock/penalties/penalties';

import { StatTile } from './stat-tile';

export function ResultsStats({ standing }: { standing: PenaltyStanding }) {
    return (
        <View className="mx-4 mt-3.5 flex-row gap-2">
            <StatTile
                label="Current Score"
                value={formatXp(standing.totalXp)}
            />
            <StatTile
                label="Record"
                value={`${String(standing.wins)}-${String(standing.losses)}`}
            />
            <StatTile
                label="Accuracy"
                value={`${standing.accuracy.toFixed(1)}%`}
            />
        </View>
    );
}
