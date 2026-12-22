import type { FollowedItem } from '@/shared/api/mock/follow/follow';

import type { FollowedEntry } from '../types/followed-entry.type';

export function mergeFollowed(
    fighters: FollowedItem[],
    organizations: FollowedItem[],
    limit: number,
): FollowedEntry[] {
    return [
        ...fighters.map(item => ({ kind: 'fighter' as const, item })),
        ...organizations.map(item => ({
            kind: 'organization' as const,
            item,
        })),
    ]
        .sort((a, b) => b.item.followedAt.localeCompare(a.item.followedAt))
        .slice(0, limit);
}
