import { useQueryClient } from '@tanstack/react-query';

import { useScorecards } from '@/features/score-fight';

import {
    predictionQueryKeys,
    type UserPicksStatus,
    useGetUserPicksInfinite,
} from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

function scorecardsOn(): boolean {
    return isFeatureEnabled('roundScoringLive') || isFeatureEnabled('roundScoringAfterFight');
}

export function usePicksQueries() {
    const queryClient = useQueryClient();
    const active = useGetUserPicksInfinite('active');
    const past = useGetUserPicksInfinite('past');
    const scorecards = useScorecards();

    return {
        active,
        past,
        scorecards,
        cardsOn: scorecardsOn(),
        loaded: (status: UserPicksStatus) =>
            queryClient.getQueryData(predictionQueryKeys.picksInfinite(status)) !== undefined,
        refetchPicks: () => queryClient.refetchQueries({ queryKey: predictionQueryKeys.picks() }),
    };
}
