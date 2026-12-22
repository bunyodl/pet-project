import { queryCacheStorage } from '@/shared/lib/offline/storage';

function storageKey(scope: string): string {
    return `greyball.notifications-feed.read.${scope}`;
}

export async function readReadIds(scope: string): Promise<string[]> {
    const raw = await queryCacheStorage.getItem(storageKey(scope));
    return raw === null ? [] : (JSON.parse(raw) as string[]);
}

export function writeReadIds(scope: string, ids: string[]): Promise<void> {
    return queryCacheStorage.setItem(storageKey(scope), JSON.stringify(ids));
}
