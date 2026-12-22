import type { SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

export type RoundCards = Record<string, SavedRound[]>;

const KEY_PREFIX = 'greyball.round-scoring.';

function isRoundCards(value: unknown): value is RoundCards {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function readRoundCards(scope: string): Promise<RoundCards> {
    const raw = await queryCacheStorage.getItem(KEY_PREFIX + scope);
    const stored: unknown = raw === null ? {} : JSON.parse(raw);
    return isRoundCards(stored) ? stored : {};
}

export function writeRoundCards(
    scope: string,
    cards: RoundCards,
): Promise<void> {
    return queryCacheStorage.setItem(KEY_PREFIX + scope, JSON.stringify(cards));
}

export function clearRoundCards(scope: string): Promise<void> {
    return queryCacheStorage.removeItem(KEY_PREFIX + scope);
}
