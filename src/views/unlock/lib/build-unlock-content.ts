import type { UnlockKind } from '@/features/prediction-recap';

import type { AchievementUnlock } from '@/shared/api/mock/achievement-unlock/achievement-unlock';
import { rarityPlayersLabel } from '@/shared/api/mock/achievement-unlock/rarity-share-label';

import { SHARE_TO_STORY, SHOW_OFF_MEDAL } from '../config/unlock-copy';
import type { UnlockContent, UnlockFacts } from '../types/unlock-content.type';
import { nextStarLine } from './next-star-line';

function formatXp(value: number): string {
    return value.toLocaleString('en-US');
}

function levelContent(facts: UnlockFacts): UnlockContent {
    const { level, tier, xpToNextLevel, tonightXp } = facts;
    const toGo = `${formatXp(xpToNextLevel)} XP to Level ${String(level + 1)}.`;

    return {
        stage: { kind: 'level', level },
        eyebrow: 'Level Up',
        title: `You’re Level ${String(level)}`,
        body: `${toGo} ${nextStarLine(tier, level)}`.trim(),
        pill: tonightXp ? `+${formatXp(tonightXp)} XP tonight` : null,
        pillTone: 'plain',
        share: SHARE_TO_STORY,
    };
}

function tierContent(facts: UnlockFacts, topPercent: number | null): UnlockContent {
    const { level, tier, previousTier } = facts;

    return {
        stage: { kind: 'tier', tier, previousTier },
        eyebrow: 'New Tier',
        title: `Promoted to ${tier}`,
        body: `From ${previousTier} to ${tier}. Level ${String(level)} and a new medal for your profile.`,
        pill: topPercent === null ? null : `Top ${String(topPercent)}% of players`,
        pillTone: 'plain',
        share: SHOW_OFF_MEDAL,
    };
}

function achievementContent(achievement: AchievementUnlock): UnlockContent {
    return {
        stage: { kind: 'achievement', achievement },
        eyebrow: 'Achievement Unlocked',
        title: achievement.name,
        body: achievement.story,
        pill: rarityPlayersLabel(achievement.rarity, achievement.holderShare),
        pillTone: 'epic',
        share: SHARE_TO_STORY,
    };
}

interface UnlockContentInput {
    kind: UnlockKind;
    facts: UnlockFacts | null;
    achievement: AchievementUnlock | null;
    topPercent: number | null;
}

export function buildUnlockContent({
    kind,
    facts,
    achievement,
    topPercent,
}: UnlockContentInput): UnlockContent | null {
    if (kind === 'achievement') {
        return achievement ? achievementContent(achievement) : null;
    }
    if (!facts) {
        return null;
    }
    return kind === 'level' ? levelContent(facts) : tierContent(facts, topPercent);
}
