import type { RoundScoringState } from '@/shared/api/mock/round-scoring/round-scoring';

import type { useRoundDraft } from '../model/hooks/use-round-draft';
import type { RoundFighter } from './round-score.type';

export interface ScoreRoundContentProps {
    fightId: number;
    round: number;
    roundCount: number;
    fighters: readonly [RoundFighter, RoundFighter];
    state: RoundScoringState;
    scoreBlind: boolean;
    onClose: () => void;
}

export interface ScoreRoundSession {
    now: number;
    online: boolean;
    editable: boolean;
    draft: ReturnType<typeof useRoundDraft>;
    locking: boolean;
    lock: () => void;
}
