import type { EventDetailsResponse } from '@/entities/event';
import type { FightPredictionStats, UserEventPrediction } from '@/entities/prediction';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import type { PredictSettings, ReadyPick } from './predict-pick.type';

export interface PickBodyProps {
    event: EventDetailsResponse;
    fight: FightDetailsResponse;
    bouts: FightDetailsResponse[];
    stats: FightPredictionStats | undefined;
    picks: UserEventPrediction[];
    picksSettled: boolean;
    now: number;
    settings: PredictSettings;
    initialChoice?: ReadyPick;
    sendingPick?: boolean;
    onPickReady?: (pick: ReadyPick) => void;
    onFightChange: (fightId: number) => void;
    onClose: () => void;
}
