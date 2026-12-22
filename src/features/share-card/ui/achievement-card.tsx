import { View } from 'react-native';

import { AchievementBadge } from '@/shared/ui/achievement-badge';
import { Text } from '@/shared/ui/text';

import { ACHIEVEMENT_BADGE_SIZE } from '../config/share-card';
import type { AchievementShareData } from '../types/share-card.type';
import { NavyStoryFrame } from './navy-story-frame';

export function AchievementCard({ data }: { data: AchievementShareData }) {
    return (
        <NavyStoryFrame caption="Achievement Unlocked">
            <View className="flex-1 items-center justify-center gap-6">
                <AchievementBadge
                    icon={data.icon}
                    rarity={data.rarity}
                    size={ACHIEVEMENT_BADGE_SIZE}
                    label={data.name}
                />
                <Text className="text-title text-on-dark text-center font-bold">
                    {data.name}
                </Text>
                <Text className="text-body text-on-dark-muted font-semibold">
                    {data.rarityLine}
                </Text>
            </View>
        </NavyStoryFrame>
    );
}
