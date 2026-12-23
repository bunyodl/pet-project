import { useMutation, useQueryClient } from '@tanstack/react-query';

import type {
    FighterSide,
    Margin,
    RoundScoringState,
} from '@/shared/api/mock/round-scoring/round-scoring';
import {
    readRoundCards,
    writeRoundCards,
} from '@/shared/api/mock/round-scoring/round-scoring-store';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { track } from '@/shared/lib/analytics/analytics';

import { setRoundScore } from '../../lib/set-round-score';
import { roundScoringKeys } from '../query-keys';

interface LockRoundInput {
    round: number;
    winner: FighterSide;
    margin: Margin;
}

export function useLockRound(fightId: number, state: RoundScoringState) {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const scope = user?.id ?? '';

    return useMutation({
        mutationFn: async ({ round, winner, margin }: LockRoundInput) => {
            if (scope === '') {
                throw new Error('Sign in to score a round.');
            }
            const cards = await readRoundCards(scope);
            const saved = cards[String(fightId)] ?? [];
            const next = {
                ...cards,
                [fightId]: setRoundScore(
                    saved,
                    { round, winner, margin, scoredLive: true },
                    {
                        endedRounds: state.endedRounds,
                        nextRoundStartsAt: state.nextRoundStartsAt,
                        now: Date.now(),
                    },
                ),
            };
            await writeRoundCards(scope, next);
            return next;
        },
        onSuccess: (cards, { round }) => {
            queryClient.setQueryData(roundScoringKeys.cards(scope), cards);
            track('score_round_locked', {
                rounds: round,
                scored_live: true,
            });
        },
    });
}
