import type { UnlockFacts } from '../types/unlock-content.type';

export const PREVIEW_FACTS: Record<'level' | 'tier', UnlockFacts> = {
    level: {
        level: 9,
        tier: 'Prospect',
        previousTier: 'Prospect',
        xpToNextLevel: 300,
        tonightXp: 40,
    },
    tier: {
        level: 11,
        tier: 'Contender',
        previousTier: 'Prospect',
        xpToNextLevel: 500,
        tonightXp: 40,
    },
};

export const PREVIEW_TOP_PERCENT = 18;
