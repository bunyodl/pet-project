import { useQuery } from '@tanstack/react-query';

import { readAfterFightCards } from '@/shared/api/mock/round-scoring/after-fight-card-store';
import { readRoundCards } from '@/shared/api/mock/round-scoring/round-scoring-store';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import type { Scorecard } from '../../types/score-fight.type';
import { scoreFightKeys } from '../query-keys';

async function readScorecards(scope: string): Promise<Scorecard[]> {
    const [live, after] = await Promise.all([readRoundCards(scope), readAfterFightCards(scope)]);
    const liveCards = Object.entries(live)
        .filter(([, rounds]) => rounds.length > 0)
        .map(([fightId, rounds]) => ({
            fightId: Number(fightId),
            scoredLive: true,
            rounds,
        }));
    const afterCards = Object.entries(after).map(
        ([fightId, card]): Scorecard =>
            card.kind === 'fight'
                ? {
                      fightId: Number(fightId),
                      scoredLive: false,
                      winner: card.winner,
                  }
                : {
                      fightId: Number(fightId),
                      scoredLive: false,
                      rounds: card.rounds,
                  },
    );
    return [...liveCards, ...afterCards];
}

function scoringOn(): boolean {
    return isFeatureEnabled('roundScoringLive') || isFeatureEnabled('roundScoringAfterFight');
}

export function useScorecards() {
    const { data: user } = useGetCurrentUser();
    const scope = user?.id ?? '';

    return useQuery({
        queryKey: scoreFightKeys.scorecards(scope),
        queryFn: () => readScorecards(scope),
        enabled: scope !== '' && scoringOn(),
        networkMode: 'always',
        meta: { persist: false },
    });
}
