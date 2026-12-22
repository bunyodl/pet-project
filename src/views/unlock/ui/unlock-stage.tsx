import { View } from 'react-native';

import { AchievementBadge } from '@/shared/ui/achievement-badge';

import { BADGE } from '../config/unlock-motion';
import type { UnlockStageData } from '../types/unlock-content.type';
import { LevelStage } from './level-stage';
import { PromotionStage } from './promotion-stage';

export function UnlockStage({ stage }: { stage: UnlockStageData }) {
    return (
        <View className="mt-6 h-[260px] w-full items-center justify-center">
            {stage.kind === 'level' ? <LevelStage level={stage.level} /> : null}
            {stage.kind === 'tier' ? (
                <PromotionStage
                    tier={stage.tier}
                    previousTier={stage.previousTier}
                />
            ) : null}
            {stage.kind === 'achievement' ? (
                <AchievementBadge
                    animate
                    icon={stage.achievement.icon}
                    rarity={stage.achievement.rarity}
                    size={BADGE.size}
                    delay={BADGE.delayMs}
                    label={stage.achievement.name}
                />
            ) : null}
        </View>
    );
}
