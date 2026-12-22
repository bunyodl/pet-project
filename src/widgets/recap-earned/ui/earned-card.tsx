import { Pressable, View } from 'react-native';

import type { EarnedAchievement } from '@/shared/api/mock/achievement-unlock/achievement-unlock';
import { rarityShortLabel } from '@/shared/api/mock/achievement-unlock/rarity-share-label';
import { AchievementBadge } from '@/shared/ui/achievement-badge';
import { Text } from '@/shared/ui/text';

import { EARNED_BADGE_SIZE } from '../config/recap-earned-config';

type EarnedCardProps = {
    achievement: EarnedAchievement;
    onPress: () => void;
};

export function EarnedCard({ achievement, onPress }: EarnedCardProps) {
    const label = rarityShortLabel(achievement.rarity, achievement.holderShare);

    return (
        <Pressable
            role="link"
            aria-label={`${achievement.name}, ${label}`}
            onPress={onPress}
            className="border-border flex-1 flex-row items-center gap-3 rounded-xl border p-3 active:opacity-70"
        >
            <AchievementBadge
                icon={achievement.icon}
                rarity={achievement.rarity}
                size={EARNED_BADGE_SIZE}
                label={achievement.name}
            />
            <View className="shrink gap-0.5">
                <Text
                    numberOfLines={1}
                    className="text-body-sm text-ink font-semibold"
                >
                    {achievement.name}
                </Text>
                <Text className="text-micro text-text-muted">{label}</Text>
            </View>
        </Pressable>
    );
}
