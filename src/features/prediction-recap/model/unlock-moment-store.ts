import type { UnlockMoment } from '../types/unlock-moment.type';

const listeners = new Set<() => void>();
let moment: UnlockMoment | null = null;

export function setUnlockMoment(next: UnlockMoment): void {
    moment = next;
    for (const listener of listeners) listener();
}

export function getUnlockMoment(): UnlockMoment | null {
    return moment;
}

export function subscribeUnlockMoment(listener: () => void): () => void {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
}
