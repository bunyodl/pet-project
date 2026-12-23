import { useMutation, useQueryClient } from '@tanstack/react-query';

import {
    readAfterFightCards,
    writeAfterFightCards,
} from '@/shared/api/mock/round-scoring/after-fight-card-store';
import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { track } from '@/shared/lib/analytics/analytics';

import { lockAfterCard } from '../../lib/lock-after-card';
import { scoreFightKeys } from '../query-keys';

export function useLockAfterCard(fightId: number) {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const scope = user?.id ?? '';

    return useMutation({
        mutationFn: async (card: AfterFightCard) => {
            if (scope === '') {
                throw new Error('Sign in to score a fight.');
            }
            const cards = await readAfterFightCards(scope);
            const next = lockAfterCard(cards, fightId, card);
            await writeAfterFightCards(scope, next);
            return next;
        },
        onSuccess: (cards, card) => {
            queryClient.setQueryData(scoreFightKeys.cards(scope), cards);
            track('card_locked', {
                rounds: card.kind === 'rounds' ? card.rounds.length : 0,
                scored_live: false,
            });
            void queryClient.invalidateQueries({
                queryKey: scoreFightKeys.scorecards(scope),
            });
        },
        meta: { silentError: true },
    });
}
