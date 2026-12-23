import type { LiveRound, LiveRoundRequest } from '@/shared/api/mock/live-round/live-round';
import { BREAK_MS, seedEndedRounds } from '@/shared/api/mock/round-scoring/round-scoring-data';

export function seedLiveRound({
    fightId,
    roundCount,
    phase,
    now,
}: LiveRoundRequest): LiveRound | null {
    if (phase !== 'live') {
        return null;
    }
    const endedRound = seedEndedRounds(fightId, roundCount);
    if (endedRound >= roundCount) {
        return null;
    }
    return { endedRound, nextRoundStartsAt: now + BREAK_MS };
}
