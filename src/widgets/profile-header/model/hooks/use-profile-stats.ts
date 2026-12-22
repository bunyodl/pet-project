import { useFollowCounts } from '@/features/follow';
import { useSavedEvents } from '@/features/save-event';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

import { PENDING_STAT_VALUE } from '../../config/profile-header-config';
import type { ProfileStat } from '../../types/profile-stat.type';
import { useAttendedCount } from './use-attended-count';

export function useProfileStats(): ProfileStat[] {
    const follows = useFollowCounts();
    const { events } = useSavedEvents();
    const attended = useAttendedCount();

    const stats: (ProfileStat | false)[] = [
        isFeatureEnabled('follow') && {
            key: 'following',
            label: 'Following',
            value: String(follows.fighters + follows.organizations),
        },
        isFeatureEnabled('saved') && {
            key: 'saved',
            label: 'Saved',
            value: String(events.length),
        },
        isFeatureEnabled('profileAttended') && {
            key: 'attended',
            label: 'Attended',
            value:
                attended === undefined ? PENDING_STAT_VALUE : String(attended),
        },
    ];

    return stats.filter(stat => stat !== false);
}
