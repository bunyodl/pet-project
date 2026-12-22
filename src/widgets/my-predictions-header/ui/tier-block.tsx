import { View } from 'react-native';

import {
    getTierStars,
    PREDICTION_TIER_CONFIG,
    type PredictionProfile,
} from '@/entities/prediction';

import { Text } from '@/shared/ui/text';

import { HERO_MEDAL_HEIGHT } from '../config/my-predictions-header-config';
import { RankPill } from './rank-pill';
import { StreakChip } from './streak-chip';
import { TierStarsRow } from './tier-stars-row';

export function TierBlock({ profile }: { profile: PredictionProfile }) {
    const { tier, level } = profile;
    const Medal = PREDICTION_TIER_CONFIG[tier].Icon;

    return (
        <View aria-label="Your tier" className="items-center gap-2 px-4 pt-2">
            <Medal
                height={HERO_MEDAL_HEIGHT}
                aria-label={`${tier} tier medal`}
            />
            <TierStarsRow stars={getTierStars(tier, level)} />
            <Text
                role="heading"
                aria-level={1}
                className="text-page-title text-ink text-center font-bold"
            >
                {`${tier} · Lv ${String(level)}`}
            </Text>
            <View className="flex-row flex-wrap justify-center gap-2">
                <StreakChip
                    current={profile.currentWinStreak}
                    best={profile.bestWinStreak}
                />
                <RankPill profile={profile} />
            </View>
        </View>
    );
}
