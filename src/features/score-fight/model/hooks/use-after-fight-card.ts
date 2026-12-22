import { useQuery } from '@tanstack/react-query';

import { readAfterFightCards } from '@/shared/api/mock/round-scoring/after-fight-card-store';
import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { scoreFightKeys } from '../query-keys';

export function useAfterFightCard(fightId: number): AfterFightCard | undefined {
    const { data: user } = useGetCurrentUser();
    const scope = user?.id ?? '';

    const { data } = useQuery({
        queryKey: scoreFightKeys.cards(scope),
        queryFn: () => readAfterFightCards(scope),
        enabled: scope !== '',
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });

    return data?.[String(fightId)];
}
