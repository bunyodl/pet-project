import type { FocusTarget } from '@/shared/ui/overlay-layer';

export interface ScoreRoundTarget {
    fightId: number;
    round: number;
    isOpen: boolean;
    version: number;
    opener?: FocusTarget;
}

let target: ScoreRoundTarget | null = null;
const listeners = new Set<() => void>();

function publish(next: ScoreRoundTarget | null) {
    target = next;
    for (const listener of listeners) {
        listener();
    }
}

export function getScoreRoundTarget(): ScoreRoundTarget | null {
    return target;
}

export function subscribeScoreRoundTarget(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export function openScoreRound(fightId: number, round: number, opener?: FocusTarget) {
    publish({
        fightId,
        round,
        isOpen: true,
        version: (target?.version ?? 0) + 1,
        opener,
    });
}

export function closeScoreRound() {
    if (target) {
        publish({ ...target, isOpen: false });
    }
}
