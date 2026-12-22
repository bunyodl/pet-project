import type { UnlockKind } from '@/features/prediction-recap';

const KINDS: readonly UnlockKind[] = ['level', 'tier', 'achievement'];

export function parseUnlockKind(value: string | undefined): UnlockKind | null {
    return KINDS.find(kind => kind === value) ?? null;
}
