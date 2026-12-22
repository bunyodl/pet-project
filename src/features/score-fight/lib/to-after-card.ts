import type {
    AfterFightCard,
    FighterSide,
} from '@/shared/api/mock/round-scoring/round-scoring';

import type { FightRules, RoundPick } from '../types/score-fight.type';
import { pickedRounds } from './picked-rounds';

type AfterCardDraft = {
    rules: FightRules;
    picks: readonly RoundPick[];
    verdict: FighterSide | undefined;
};

export function toAfterCard({
    rules,
    picks,
    verdict,
}: AfterCardDraft): AfterFightCard | null {
    if (rules === 'fight') {
        return verdict
            ? { kind: 'fight', winner: verdict, scoredAfter: true }
            : null;
    }
    const rounds = pickedRounds(picks);
    if (picks.length === 0 || rounds.length < picks.length) return null;
    return { kind: 'rounds', rounds, scoredAfter: true };
}
