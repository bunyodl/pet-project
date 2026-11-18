import { TierBeginner } from '@/shared/assets/svg/tier-beginner';
import { TierChallenger } from '@/shared/assets/svg/tier-challenger';
import { TierChampion } from '@/shared/assets/svg/tier-champion';
import { TierContender } from '@/shared/assets/svg/tier-contender';
import { TierHallOfFamer } from '@/shared/assets/svg/tier-hall-of-famer';
import { TierProspect } from '@/shared/assets/svg/tier-prospect';
import type { SvgAsset } from '@/shared/assets/svg/types';

import type { PredictionTier } from '../model/types/prediction-tier.type';

export interface PredictionTierConfig {
    Icon: SvgAsset;
}

export const PREDICTION_TIER_CONFIG: Record<
    PredictionTier,
    PredictionTierConfig
> = {
    Beginner: { Icon: TierBeginner },
    Prospect: { Icon: TierProspect },
    Contender: { Icon: TierContender },
    Challenger: { Icon: TierChallenger },
    Champion: { Icon: TierChampion },
    'Hall of Famer': { Icon: TierHallOfFamer },
};
