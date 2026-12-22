import type { Scorecard } from '@/features/score-fight';

type RoundCard = Extract<Scorecard, { rounds: unknown }>;

export function pickRoundCard(
    cards: readonly Scorecard[],
    fightId: number,
): RoundCard | null {
    const mine = cards.filter(
        (card): card is RoundCard =>
            card.fightId === fightId && 'rounds' in card,
    );
    return mine.find(card => card.scoredLive) ?? mine[0] ?? null;
}
