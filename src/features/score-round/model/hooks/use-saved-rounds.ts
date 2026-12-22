import { useQuery } from '@tanstack/react-query';

import type { SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';
import { readRoundCards } from '@/shared/api/mock/round-scoring/round-scoring-store';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { roundScoringKeys } from '../query-keys';

const NO_ROUNDS: SavedRound[] = [];

export function useSavedRounds(fightId: number): SavedRound[] {
    const { data: user } = useGetCurrentUser();
    const scope = user?.id ?? '';

    const { data } = useQuery({
        queryKey: roundScoringKeys.cards(scope),
        queryFn: () => readRoundCards(scope),
        enabled: scope !== '',
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });

    return data?.[String(fightId)] ?? NO_ROUNDS;
}
