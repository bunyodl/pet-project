import type { AfterFightCards } from '@/shared/api/mock/round-scoring/after-fight-card-store';
import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';

import { CARD_LOCKED_MESSAGE } from '../config/score-fight';

export function lockAfterCard(
    cards: AfterFightCards,
    fightId: number,
    card: AfterFightCard,
): AfterFightCards {
    if (cards[String(fightId)]) {
        throw new Error(CARD_LOCKED_MESSAGE);
    }
    return { ...cards, [fightId]: card };
}
