import type { RecentView } from '../types/recent-view.type';

const KINDS = ['fighter', 'event', 'organization'];

function isRecentView(value: unknown): value is RecentView {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const { kind, slug, name } = value as Record<string, unknown>;

    return (
        typeof kind === 'string' &&
        KINDS.includes(kind) &&
        typeof slug === 'string' &&
        typeof name === 'string'
    );
}

export function parseRecentViews(raw: string | null): RecentView[] {
    if (raw === null) {
        return [];
    }
    const parsed: unknown = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed.filter(isRecentView) : [];
}
