import { onlineManager, useQueryClient } from '@tanstack/react-query';

import { sendFollowChanges } from '@/shared/api/mock/follow/get-follow';
import { useFeature } from '@/shared/hooks/use-feature';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { track } from '@/shared/lib/analytics/analytics';
import { reportError } from '@/shared/lib/error-reporter';

import { followId } from '../../lib/follow-state';
import { toggleFollow } from '../../lib/toggle-follow';
import type { FollowResult, FollowTarget } from '../../types/follow-state';
import { followQuery } from '../follow-query';
import { saveFollowState } from '../save-follow-state';

export function useToggleFollow() {
    const queryClient = useQueryClient();
    const { enabled } = useFeature('follow');
    const { data: user } = useGetCurrentUser();

    return async function toggle(target: FollowTarget): Promise<FollowResult | null> {
        if (!enabled || !user) {
            return null;
        }

        const current = await queryClient.ensureQueryData(followQuery(user.id));
        const online = onlineManager.isOnline();
        const { state, result } = toggleFollow(current, target, {
            online,
            now: new Date(),
        });
        await saveFollowState(queryClient, user.id, state);
        track(result.following ? 'follow' : 'unfollow', { kind: target.kind });
        if (online) {
            sendFollowChanges([
                {
                    id: followId(target.kind, target.slug),
                    kind: target.kind,
                    slug: target.slug,
                    following: result.following,
                },
            ]).catch(reportError);
        }
        return result;
    };
}
