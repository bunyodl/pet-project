import type { QueryClient } from '@tanstack/react-query';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

import { followQuery } from './follow-query';

export async function replayQueuedFollows(queryClient: QueryClient, userId: string): Promise<void> {
    if (!isFeatureEnabled('follow')) {
        return;
    }
    await queryClient.fetchQuery({ ...followQuery(userId), staleTime: 0 });
}
