import { queryCacheStorage } from '@/shared/lib/offline/storage';

import type { ProfileExtras } from '../types/profile-extras.type';

const EMPTY: ProfileExtras = { city: '', bio: '' };

function storageKey(userId: string): string {
    return `greyball.profile-extras.${userId}`;
}

export async function readProfileExtras(
    userId: string,
): Promise<ProfileExtras> {
    const raw = await queryCacheStorage.getItem(storageKey(userId));
    return raw === null ? EMPTY : { ...EMPTY, ...JSON.parse(raw) };
}

export function writeProfileExtras(
    userId: string,
    extras: ProfileExtras,
): Promise<void> {
    return queryCacheStorage.setItem(
        storageKey(userId),
        JSON.stringify(extras),
    );
}
