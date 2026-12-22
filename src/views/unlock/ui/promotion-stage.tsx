import Animated, { useReducedMotion } from 'react-native-reanimated';

import {
    PREDICTION_TIER_CONFIG,
    type PredictionTier,
} from '@/entities/prediction';

import { MEDAL_IN, MEDAL_OUT, MEDAL_SIZES } from '../config/unlock-motion';

type PromotionStageProps = {
    tier: PredictionTier;
    previousTier: PredictionTier;
};

export function PromotionStage({ tier, previousTier }: PromotionStageProps) {
    const reduced = useReducedMotion();
    const OldMedal = PREDICTION_TIER_CONFIG[previousTier].Icon;
    const NewMedal = PREDICTION_TIER_CONFIG[tier].Icon;

    return (
        <>
            {reduced ? null : (
                <Animated.View
                    aria-hidden
                    className="absolute"
                    style={MEDAL_OUT}
                >
                    <OldMedal {...MEDAL_SIZES.old} />
                </Animated.View>
            )}
            <Animated.View
                className="absolute"
                style={reduced ? undefined : MEDAL_IN}
            >
                <NewMedal
                    {...MEDAL_SIZES.new}
                    aria-label={`${tier} tier medal`}
                />
            </Animated.View>
        </>
    );
}
