import { queryCacheStorage } from '@/shared/lib/offline/storage';

import { emptyFollowState } from '../lib/follow-state';
import type { FollowState } from '../types/follow-state';

function storageKey(userId: string): string {
    return `greyball.follow.${userId}`;
}

export async function readFollowState(userId: string): Promise<FollowState> {
    const raw = await queryCacheStorage.getItem(storageKey(userId));
    if (raw === null) {
        return emptyFollowState;
    }
    return { ...emptyFollowState, ...JSON.parse(raw) };
}

export function writeFollowState(userId: string, state: FollowState): Promise<void> {
    return queryCacheStorage.setItem(storageKey(userId), JSON.stringify(state));
}
