import type { CardRound, RoundScore } from '@/features/score-round';

import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

export type UserFightCard =
    | { kind: 'rounds'; rounds: CardRound[]; total: RoundScore }
    | { kind: 'fight'; winner: FighterSide };
