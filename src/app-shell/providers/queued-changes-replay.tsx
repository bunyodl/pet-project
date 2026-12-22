import { onlineManager, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { replayQueuedFollows } from '@/features/follow';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { reportError } from '@/shared/lib/error-reporter';

export function QueuedChangesReplay() {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const userId = user?.id;

    useEffect(() => {
        if (!userId) {
            return;
        }
        return onlineManager.subscribe(online => {
            if (online) {
                replayQueuedFollows(queryClient, userId).catch(reportError);
            }
        });
    }, [queryClient, userId]);

    return null;
}
