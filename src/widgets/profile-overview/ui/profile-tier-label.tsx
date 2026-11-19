import { View } from 'react-native';

import {
    PREDICTION_TIER_CONFIG,
    type PredictionTier,
} from '@/entities/prediction';

import { Badge } from '@/shared/ui/badge';

interface ProfileTierLabelProps {
    tier: PredictionTier;
}

export function ProfileTierLabel({ tier }: ProfileTierLabelProps) {
    const { Icon } = PREDICTION_TIER_CONFIG[tier];

    return (
        <Badge variant="inline" className="gap-1" textClassName="text-sm">
            <View className="size-6 shrink-0 items-center justify-center">
                <Icon width={24} height={24} />
            </View>
            {tier}
        </Badge>
    );
}
