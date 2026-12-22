import { View } from 'react-native';

import {
    PREDICTION_TIER_CONFIG,
    type PredictionTier,
} from '@/entities/prediction';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import {
    FUTURE_TIER_FILTER,
    FUTURE_TIER_OPACITY,
    PATH_MEDAL_HEIGHT,
} from '../config/my-predictions-header-config';

type PathMedalProps = {
    tier: PredictionTier;
    place: 'past' | 'current' | 'future';
};

export function PathMedal({ tier, place }: PathMedalProps) {
    const Medal = PREDICTION_TIER_CONFIG[tier].Icon;
    const current = place === 'current';
    const future = place === 'future';

    return (
        <View className="min-w-0 flex-1 items-center gap-1">
            <View
                style={
                    future
                        ? {
                              opacity: FUTURE_TIER_OPACITY,
                              filter: FUTURE_TIER_FILTER,
                          }
                        : undefined
                }
            >
                <Medal
                    height={
                        current
                            ? PATH_MEDAL_HEIGHT.current
                            : PATH_MEDAL_HEIGHT.other
                    }
                />
            </View>
            <Text
                numberOfLines={2}
                className={cn(
                    'text-center text-[10px] leading-[1.2]',
                    current
                        ? 'text-ink font-bold'
                        : 'text-text-muted font-medium',
                )}
            >
                {tier}
            </Text>
        </View>
    );
}
