import { useState } from 'react';

import type {
    FighterSide,
    Margin,
    RoundScoringState,
} from '@/shared/api/mock/round-scoring/round-scoring';

import { buildCard } from '../../lib/build-card';
import { useSavedRounds } from './use-saved-rounds';

interface UseRoundDraftParams {
    fightId: number;
    round: number;
    deductions: RoundScoringState['deductions'];
}

export function useRoundDraft({ fightId, round, deductions }: UseRoundDraftParams) {
    const saved = useSavedRounds(fightId);
    const previous = saved.find(entry => entry.round === round);
    const [winner, setWinner] = useState<FighterSide | undefined>(previous?.winner);
    const [margin, setMargin] = useState<Margin | undefined>(previous?.margin);
    const [locked, setLocked] = useState(false);
    const card = buildCard(saved, deductions);

    return {
        winner,
        setWinner,
        margin,
        setMargin,
        locked,
        setLocked,
        card,
        scored: card.rounds.find(entry => entry.round === round),
    };
}
