import type { FansVsJudgesRequest } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

export interface FightSummary {
    request: FansVsJudgesRequest & { winner: FighterSide };
    fighterNames: readonly [string, string];
}
