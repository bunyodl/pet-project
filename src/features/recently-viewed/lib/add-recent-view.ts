import { MAX_RECENT_VIEWS } from '../config/recent-views-config';
import type { RecentView } from '../types/recent-view.type';

export function isSameView(a: RecentView, b: RecentView): boolean {
    return a.kind === b.kind && a.slug === b.slug;
}

export function addRecentView(
    views: readonly RecentView[],
    view: RecentView,
): RecentView[] {
    const others = views.filter(other => !isSameView(other, view));

    return [view, ...others].slice(0, MAX_RECENT_VIEWS);
}
