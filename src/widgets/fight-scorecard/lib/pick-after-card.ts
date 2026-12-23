import { withinRounds } from '@/features/score-round';

import type { AfterFightCard, SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';

import type { AfterCard } from '../types/after-card.type';

export function pickAfterCard(
    live: readonly SavedRound[],
    locked: AfterFightCard | undefined,
    roundCount: number,
): AfterCard | null {
    const liveRounds = withinRounds(live, roundCount);
    if (liveRounds.length > 0) {
        return { scoredLive: true, card: { kind: 'rounds', rounds: liveRounds } };
    }
    if (!locked) {
        return null;
    }
    const card =
        locked.kind === 'rounds'
            ? { ...locked, rounds: withinRounds(locked.rounds, roundCount) }
            : locked;
    return { scoredLive: false, card };
}
