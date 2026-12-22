import type { PendingPick } from '../types/pending-pick.type';

export function isPendingPickStale(pick: PendingPick, now: number): boolean {
    return pick.lockAt !== null && now >= pick.lockAt;
}
