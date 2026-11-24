import { useQuery } from '@tanstack/react-query';

import { useFeature } from '@/shared/hooks/use-feature';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { emptyFollowState } from '../../lib/follow-state';
import type { FollowState } from '../../types/follow-state';
import { followQuery } from '../follow-query';

export function useFollowState(): FollowState {
    const { enabled } = useFeature('follow');
    const { data: user } = useGetCurrentUser();
    const { data } = useQuery({
        ...followQuery(user?.id ?? ''),
        enabled: enabled && Boolean(user),
    });
    return data ?? emptyFollowState;
}
