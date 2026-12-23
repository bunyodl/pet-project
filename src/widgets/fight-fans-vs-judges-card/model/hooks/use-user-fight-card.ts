import { useAfterFightCard, useAfterFightJudging } from '@/features/score-fight';
import { buildCard, useSavedRounds } from '@/features/score-round';

import type { FansVsJudgesRequest } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import type { RefereeDeduction } from '@/shared/api/mock/round-scoring/round-scoring';

import type { UserFightCard } from '../../types/user-fight-card.type';

const NO_DEDUCTIONS: RefereeDeduction[] = [];

export function useUserFightCard(request: FansVsJudgesRequest): UserFightCard | null {
    const live = useSavedRounds(request.fightId);
    const locked = useAfterFightCard(request.fightId);
    const judging = useAfterFightJudging(request);
    const deductions = judging.data?.deductions ?? NO_DEDUCTIONS;

    if (live.length === 0 && locked?.kind === 'fight') {
        return { kind: 'fight', winner: locked.winner };
    }
    const lockedRounds = locked?.kind === 'rounds' ? locked.rounds : [];
    const saved = live.length > 0 ? live : lockedRounds;
    if (saved.length === 0) {
        return null;
    }
    return { kind: 'rounds', ...buildCard(saved, deductions) };
}
