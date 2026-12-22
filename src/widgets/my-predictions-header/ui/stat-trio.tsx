import { View } from 'react-native';

import type { PredictionProfile } from '@/entities/prediction';

import { formatXp } from '../lib/build-level-lines';
import { formatAccuracyPercent } from '../lib/format-accuracy-percent';
import { StatTile } from './stat-tile';

export function StatTrio({ profile }: { profile: PredictionProfile }) {
    return (
        <View className="mx-4 mt-4.5 flex-row gap-2">
            <StatTile label="Current Score" value={formatXp(profile.totalXp)} />
            <StatTile
                label="Record"
                value={`${String(profile.wins)}-${String(profile.losses)}`}
            />
            <StatTile
                label="Accuracy"
                value={formatAccuracyPercent(profile.accuracy)}
            />
        </View>
    );
}
