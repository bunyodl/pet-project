import { Shield } from 'lucide-react-native';
import { View } from 'react-native';

import type { PredictionTier } from '@/entities/prediction';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { TIER_FIRST_LEVEL } from '../config/penalty-rules';
import { FLOOR_TICK_TOP } from '../config/piece-styles';
import { formatXp } from '../lib/format-xp';
import { tierFloorXp } from '../lib/tier-floor-xp';

type TierFloorMarkerProps = {
    tier: PredictionTier;
    level: number;
    end?: string;
};

export function TierFloorMarker({ tier, level, end }: TierFloorMarkerProps) {
    const floorOnBar = level === TIER_FIRST_LEVEL[tier];

    return (
        <View className="flex-row items-center justify-between gap-3">
            {floorOnBar ? (
                <View
                    aria-hidden
                    className="bg-ink absolute -left-0.5 h-5 w-1 rounded-xs"
                    style={{ top: FLOOR_TICK_TOP }}
                />
            ) : null}
            <View className="flex-row items-center gap-1">
                <Icon
                    as={Shield}
                    className="text-ink size-[13px]"
                    strokeWidth={2.2}
                />
                <Text className="text-micro text-ink font-semibold">
                    {`Floor · ${formatXp(tierFloorXp(tier))} XP`}
                </Text>
            </View>
            {end ? (
                <Text className="text-micro text-text-muted">{end}</Text>
            ) : null}
        </View>
    );
}
