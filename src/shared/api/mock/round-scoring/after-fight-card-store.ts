import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

export type AfterFightCards = Record<string, AfterFightCard>;

const KEY_PREFIX = 'greyball.after-fight-cards.';

function isAfterFightCards(value: unknown): value is AfterFightCards {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function readAfterFightCards(
    scope: string,
): Promise<AfterFightCards> {
    const raw = await queryCacheStorage.getItem(KEY_PREFIX + scope);
    const stored: unknown = raw === null ? {} : JSON.parse(raw);
    return isAfterFightCards(stored) ? stored : {};
}

export function writeAfterFightCards(
    scope: string,
    cards: AfterFightCards,
): Promise<void> {
    return queryCacheStorage.setItem(KEY_PREFIX + scope, JSON.stringify(cards));
}

export function clearAfterFightCards(scope: string): Promise<void> {
    return queryCacheStorage.removeItem(KEY_PREFIX + scope);
}
