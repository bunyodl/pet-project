import type { FightResult } from '@/shared/types/fight/fight-result.type';

import type { PickFighterCard } from './pick-fighter-card.type';
import type { UserPickPrediction } from './user-pick-prediction.type';

export interface UserPicksFight {
    id: number;
    type: string | null;
    lead: string | null;
    finishedAtRound: number | null;
    finishedAtTime: string | null;
    fightResult: FightResult | null;
    winnerId: number | null;
    predictionsEnabled: boolean;
    fighter1Card: PickFighterCard;
    fighter2Card: PickFighterCard;
    prediction: UserPickPrediction;
}
