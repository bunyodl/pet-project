import { View } from 'react-native';

import {
    PREDICTION_TIER_CONFIG,
    type PredictionProfile,
} from '@/entities/prediction';

import { Progress } from '@/shared/ui/progress';
import { Text } from '@/shared/ui/text';

import { LEVEL_MEDAL } from '../config/recap-level-config';
import { buildLevelRow } from '../lib/build-level-row';

export function RecapLevel({ profile }: { profile: PredictionProfile }) {
    const Medal = PREDICTION_TIER_CONFIG[profile.tier].Icon;
    const row = buildLevelRow(profile);

    return (
        <View
            aria-label="Level progress"
            className="bg-surface greyball-border gap-2.5 p-4"
        >
            <View className="flex-row items-center gap-3">
                <Medal
                    aria-hidden
                    width={LEVEL_MEDAL.width}
                    height={LEVEL_MEDAL.height}
                />
                <Text className="text-body text-ink flex-1 font-semibold">
                    {row.title}
                </Text>
                <Text className="text-caption text-text-muted">{row.xp}</Text>
            </View>
            <Progress
                value={row.percent}
                aria-label="XP toward the next level"
                className="bg-background"
            />
        </View>
    );
}
