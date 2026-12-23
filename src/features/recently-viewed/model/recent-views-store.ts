import { onDeviceHistoryCleared } from '@/shared/lib/session/device-history';

import { MAX_RECENT_VIEWS } from '../config/recent-views-config';
import { addRecentView, isSameView } from '../lib/add-recent-view';
import type { RecentView } from '../types/recent-view.type';
import { readRecentViews, writeRecentViews } from './recent-views-storage';

const NONE: RecentView[] = [];
const listeners = new Set<() => void>();
let views = NONE;
let hydration: Promise<void> | null = null;

function emit() {
    for (const listener of listeners) {
        listener();
    }
}

function hydrate(): Promise<void> {
    hydration ??= readRecentViews().then(stored => {
        const unseen = stored.filter(old => !views.some(current => isSameView(current, old)));
        views = [...views, ...unseen].slice(0, MAX_RECENT_VIEWS);
        emit();
    });

    return hydration;
}

async function update(next: (current: RecentView[]) => RecentView[]) {
    await hydrate();
    views = next(views);
    emit();
    await writeRecentViews(views);
}

export function subscribeRecentViews(listener: () => void): () => void {
    listeners.add(listener);
    void hydrate();

    return () => {
        listeners.delete(listener);
    };
}

export function getRecentViews(): RecentView[] {
    return views;
}

export function recordRecentView(view: RecentView): Promise<void> {
    return update(current => addRecentView(current, view));
}

export function clearRecentViews(): Promise<void> {
    return update(() => NONE);
}

onDeviceHistoryCleared(() => {
    void clearRecentViews();
});
