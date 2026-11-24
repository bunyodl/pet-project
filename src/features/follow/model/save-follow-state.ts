import type { QueryClient } from '@tanstack/react-query';

import type { FollowState } from '../types/follow-state';
import { followQuery } from './follow-query';
import { writeFollowState } from './follow-storage';

export function saveFollowState(
    queryClient: QueryClient,
    userId: string,
    state: FollowState,
): Promise<void> {
    queryClient.setQueryData(followQuery(userId).queryKey, state);
    return writeFollowState(userId, state);
}
