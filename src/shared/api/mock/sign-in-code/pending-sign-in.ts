import type { PendingSignIn } from '@/shared/api/mock/sign-in-code/sign-in-code';

let current: PendingSignIn | null = null;
const listeners = new Set<() => void>();

function emit(): void {
    for (const listener of listeners) {
        listener();
    }
}

export function getPendingSignIn(): PendingSignIn | null {
    return current;
}

export function subscribePendingSignIn(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export function setPendingSignIn(pending: PendingSignIn): void {
    current = pending;
    emit();
}

export function clearPendingSignIn(): void {
    current = null;
    emit();
}
