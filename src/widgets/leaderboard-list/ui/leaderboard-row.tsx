import { View } from 'react-native';

import { PREDICTION_TIER_CONFIG } from '@/entities/prediction';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { AchievementBadge } from '@/shared/ui/achievement-badge';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { BADGE_SIZE, MEDAL_HEIGHT, MEDAL_WIDTH } from '../config/list-config';
import type { LeaderboardListEntry } from '../types/leaderboard-list-entry.type';

export function LeaderboardRow({ entry }: { entry: LeaderboardListEntry }) {
    const { achievement } = entry;
    const Medal = PREDICTION_TIER_CONFIG[entry.tier].Icon;

    return (
        <View
            role="listitem"
            className="border-divider mx-4 min-h-15 flex-row items-center gap-3 border-b py-2"
        >
            <Text className="font-display text-body-lg w-7 text-center">
                {entry.rank}
            </Text>
            <Avatar className="size-10" aria-hidden>
                <AvatarFallback textClassName="text-caption">
                    {initialsFormatter(entry.name)}
                </AvatarFallback>
            </Avatar>
            <View className="min-w-0 flex-1 gap-0.5">
                <Text numberOfLines={1} className="text-body font-semibold">
                    {entry.name}
                </Text>
                <View className="flex-row items-center gap-1">
                    <Medal
                        width={MEDAL_WIDTH}
                        height={MEDAL_HEIGHT}
                        aria-hidden
                    />
                    <Text className="text-micro text-text-muted shrink">
                        {entry.tier} · {entry.detail}
                    </Text>
                </View>
            </View>
            {achievement ? (
                <FeatureGate name="achievements">
                    <AchievementBadge
                        icon={achievement.icon}
                        rarity={achievement.rarity}
                        size={BADGE_SIZE}
                        label={achievement.name}
                    />
                </FeatureGate>
            ) : null}
            <Text className="text-body-sm min-w-16 text-right font-bold">
                {entry.valueLabel}
            </Text>
        </View>
    );
}
