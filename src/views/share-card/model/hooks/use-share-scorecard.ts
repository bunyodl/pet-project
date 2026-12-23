import { useFansVsJudges } from '@/widgets/fight-fans-vs-judges-card';

import { useAfterFightJudging, useScorecards } from '@/features/score-fight';
import { buildCard, withinRounds } from '@/features/score-round';

import type { GetEventFightResponse } from '@/entities/event';

import type { RefereeDeduction } from '@/shared/api/mock/round-scoring/round-scoring';

import { fansAgree } from '../../lib/fans-agree';
import { pickRoundCard } from '../../lib/pick-round-card';
import { toFightRequest } from '../../lib/to-fight-request';
import { toShareFighter } from '../../lib/to-share-fighter';
import type { ShareScorecardState } from '../../types/share-scorecard-state.type';
import { useCachedFightEvent } from './use-cached-fight-event';

const NO_DEDUCTIONS: RefereeDeduction[] = [];

export function useShareScorecard(fight: GetEventFightResponse['fight']): ShareScorecardState {
    const request = toFightRequest(fight);
    const scorecards = useScorecards();
    const judging = useAfterFightJudging(request);
    const fans = useFansVsJudges(request);
    const event = useCachedFightEvent(fight.id, fight.type);

    if (scorecards.data === undefined) {
        return { status: scorecards.isError ? 'none' : 'pending' };
    }
    const saved = pickRoundCard(scorecards.data, fight.id);
    if (saved === null) {
        return { status: 'none' };
    }

    const { rounds, total } = buildCard(
        withinRounds(saved.rounds, request.roundCount || null),
        judging.data?.deductions ?? NO_DEDUCTIONS,
    );
    return {
        status: 'ready',
        card: {
            fighters: [
                toShareFighter(fight.fighter1.fullName),
                toShareFighter(fight.fighter2.fullName),
            ],
            ...event,
            rounds: rounds.map(({ round, score }) => ({ round, score })),
            total,
            scoredLive: saved.scoredLive,
            fansAgree: fight.result && fans.data ? fansAgree(fans.data.total, total) : null,
        },
    };
}
