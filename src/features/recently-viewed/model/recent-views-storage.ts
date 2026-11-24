import { reportError } from '@/shared/lib/error-reporter';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

import { RECENT_VIEWS_STORAGE_KEY } from '../config/recent-views-config';
import { parseRecentViews } from '../lib/parse-recent-views';
import type { RecentView } from '../types/recent-view.type';

export async function readRecentViews(): Promise<RecentView[]> {
    try {
        return parseRecentViews(
            await queryCacheStorage.getItem(RECENT_VIEWS_STORAGE_KEY),
        );
    } catch (error) {
        reportError(error);
        return [];
    }
}

export async function writeRecentViews(
    views: readonly RecentView[],
): Promise<void> {
    try {
        await queryCacheStorage.setItem(
            RECENT_VIEWS_STORAGE_KEY,
            JSON.stringify(views),
        );
    } catch (error) {
        reportError(error);
    }
}
