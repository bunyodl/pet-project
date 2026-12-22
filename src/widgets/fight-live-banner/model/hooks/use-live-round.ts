import { useQuery } from '@tanstack/react-query';

import { getLiveRound } from '@/shared/api/mock/live-round/get-live-round';
import type { LiveRoundRequest } from '@/shared/api/mock/live-round/live-round';
import { useFeature } from '@/shared/hooks/use-feature';

import { liveRoundKeys } from '../query-keys';

export function useLiveRound(request: Omit<LiveRoundRequest, 'now'>) {
    const { enabled } = useFeature('liveRounds');

    return useQuery({
        queryKey: liveRoundKeys.round(request.fightId, request.phase),
        queryFn: () => getLiveRound({ ...request, now: Date.now() }),
        enabled: enabled && request.phase === 'live',
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });
}
