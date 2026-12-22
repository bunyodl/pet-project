import { useFollowing } from '@/features/follow';

import { PREVIEW_LIMIT } from '../../config/profile-lists-config';
import { mergeFollowed } from '../../lib/merge-followed';
import type { FollowedEntry } from '../../types/followed-entry.type';

export function useFollowedPreview(): FollowedEntry[] {
    const fighters = useFollowing('fighter');
    const organizations = useFollowing('organization');

    return mergeFollowed(fighters, organizations, PREVIEW_LIMIT);
}
