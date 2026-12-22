import {
    formatSigned,
    formatXpDelta,
    penaltyForTier,
} from '@/features/xp-penalties';

export type IntroRule = {
    badge: string | null;
    tone: 'loss' | 'win' | 'shield';
    title: string;
    body: string;
};

export function buildIntroRules(): IntroRule[] {
    const top = formatSigned(-penaltyForTier('Hall of Famer'));

    return [
        {
            badge: formatXpDelta(-penaltyForTier('Contender')),
            tone: 'loss',
            title: 'Per wrong pick',
            body: `Rises by tier, up to ${top} for Hall of Famer.`,
        },
        {
            badge: formatXpDelta(0),
            tone: 'win',
            title: 'Underdog picks stay free',
            body: 'Back the underdog and miss: you lose nothing.',
        },
        {
            badge: null,
            tone: 'shield',
            title: 'Your tier is protected',
            body: 'You can’t drop below Contender, however a night goes.',
        },
    ];
}
