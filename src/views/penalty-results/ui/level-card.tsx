import { View } from 'react-native';

import { TierFloorMarker } from '@/features/xp-penalties';

import { PREDICTION_TIER_CONFIG } from '@/entities/prediction';

import type { PenaltyStanding } from '@/shared/api/mock/penalties/penalties';
import { Progress } from '@/shared/ui/progress';
import { Text } from '@/shared/ui/text';

import { LEVEL_MEDAL } from '../config/level-card-config';
import { buildLevelCard } from '../lib/build-level-card';
import { StreakPill } from './streak-pill';

export function LevelCard({ standing }: { standing: PenaltyStanding }) {
    const Medal = PREDICTION_TIER_CONFIG[standing.tier].Icon;
    const card = buildLevelCard(standing);

    return (
        <View
            aria-label="Level"
            className="border-border greyball-border mx-4 mt-4 gap-3.5 border p-[18px]"
        >
            <View className="flex-row items-center gap-3.5">
                <Medal aria-hidden {...LEVEL_MEDAL} />
                <View className="flex-1 gap-0.5">
                    <Text className="text-card-title text-ink font-bold">
                        {card.title}
                    </Text>
                    <Text className="text-caption text-text-muted">
                        {card.total}
                    </Text>
                </View>
                <StreakPill streak={standing.winStreak} />
            </View>
            <View className="gap-2">
                <Progress value={card.percent} aria-label="Level progress" />
                <TierFloorMarker
                    tier={standing.tier}
                    level={standing.level}
                    end={card.end}
                />
            </View>
            {card.atFloor ? (
                <View
                    role="status"
                    className="bg-primary-tint rounded-md px-3.5 py-3"
                >
                    <Text className="text-body-sm text-primary-text">
                        {`You’re at your ${standing.tier} floor. Wrong picks can’t take you any lower.`}
                    </Text>
                </View>
            ) : null}
        </View>
    );
}
