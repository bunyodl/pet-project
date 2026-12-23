import type { FightRules } from '@/features/score-fight';
import { getScoringRules } from '@/features/score-round';

export function getAfterScoring(discipline: string, roundCount: number | null): FightRules | null {
    const rules = getScoringRules(discipline);
    if (rules === 'none') {
        return null;
    }
    if (rules === 'rounds' && roundCount === null) {
        return null;
    }
    return rules;
}
