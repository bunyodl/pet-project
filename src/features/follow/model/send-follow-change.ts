import type { QueryClient } from '@tanstack/react-query';

import type { FollowChange } from '@/shared/api/mock/follow/follow';
import { sendFollowChanges } from '@/shared/api/mock/follow/get-follow';
import { reportError } from '@/shared/lib/error-reporter';

import { withPending } from '../lib/follow-state';
import { followQuery } from './follow-query';
import { saveFollowState } from './save-follow-state';

export async function sendFollowChange(
    queryClient: QueryClient,
    userId: string,
    change: FollowChange,
): Promise<void> {
    try {
        await sendFollowChanges([change]);
    } catch (error) {
        reportError(error);
        const latest = await queryClient.ensureQueryData(followQuery(userId));
        await saveFollowState(queryClient, userId, withPending(latest, change.id));
    }
}
