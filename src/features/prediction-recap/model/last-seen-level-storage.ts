import { queryCacheStorage } from '@/shared/lib/offline/storage';
import { TIER_NAMES } from '@/shared/ui/tier-medal';

import type { LevelSnapshot } from '../types/level-snapshot.type';

const KEY_PREFIX = 'greyball.last-seen-level.';

function isSnapshot(value: unknown): value is LevelSnapshot {
    if (typeof value !== 'object' || value === null) return false;
    const { level, tier } = value as Record<string, unknown>;
    return typeof level === 'number' && TIER_NAMES.some(name => name === tier);
}

export async function readLastSeenLevel(
    scope: string,
): Promise<LevelSnapshot | null> {
    const raw = await queryCacheStorage.getItem(KEY_PREFIX + scope);
    const stored: unknown = raw === null ? null : JSON.parse(raw);
    return isSnapshot(stored) ? stored : null;
}

export function writeLastSeenLevel(
    scope: string,
    snapshot: LevelSnapshot,
): Promise<void> {
    return queryCacheStorage.setItem(
        KEY_PREFIX + scope,
        JSON.stringify({ level: snapshot.level, tier: snapshot.tier }),
    );
}
