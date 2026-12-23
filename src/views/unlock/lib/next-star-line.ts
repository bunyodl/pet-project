import { getTierStars, type PredictionTier } from '@/entities/prediction';

import { TIER_NAMES } from '@/shared/ui/tier-medal';

import { ORDINALS, STAR_LOOKAHEAD_LEVELS } from '../config/unlock-copy';

function levelsAway(count: number): string {
    return count === 1 ? 'One more level' : `${String(count)} more levels`;
}

function ordinal(position: number): string {
    return ORDINALS[position - 1] ?? `${String(position)}th`;
}

function levelsToNextStar(tier: PredictionTier, level: number): number | null {
    const now = getTierStars(tier, level);
    if (tier !== 'Hall of Famer' && now.filled >= now.total) {
        return null;
    }
    for (let step = 1; step <= STAR_LOOKAHEAD_LEVELS; step += 1) {
        if (getTierStars(tier, level + step).filled > now.filled) {
            return step;
        }
    }
    return null;
}

export function nextStarLine(tier: PredictionTier, level: number): string {
    const steps = levelsToNextStar(tier, level);
    if (steps !== null) {
        const star = getTierStars(tier, level).filled + 1;
        return `${levelsAway(steps)} for your ${ordinal(star)} ${tier} star.`;
    }
    const nextTier = TIER_NAMES[TIER_NAMES.indexOf(tier) + 1];
    return nextTier ? `One more level to ${nextTier}.` : '';
}
