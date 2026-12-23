import { FIGHT_DISCIPLINES, ROUND_DISCIPLINES } from '../config/scoring';
import type { ScoringRules } from '../types/round-score.type';

export function getScoringRules(discipline: string): ScoringRules {
    if (ROUND_DISCIPLINES.has(discipline)) {
        return 'rounds';
    }
    if (FIGHT_DISCIPLINES.has(discipline)) {
        return 'fight';
    }
    return 'none';
}
