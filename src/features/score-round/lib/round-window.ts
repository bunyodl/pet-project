import type { RoundClock } from '../types/round-score.type';

export function canEditRound(round: number, clock: RoundClock): boolean {
    return (
        round === clock.endedRounds &&
        clock.nextRoundStartsAt !== null &&
        clock.now < clock.nextRoundStartsAt
    );
}
