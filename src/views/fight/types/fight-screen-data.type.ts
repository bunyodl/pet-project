import type { EventDetailsResponse } from '@/entities/event';
import type { FightPredictionSummary, UserEventPrediction } from '@/entities/prediction';

import type { FightPhase } from './fight-phase.type';
import type { FightRecord } from './fight-record.type';

export type FightStatsStatus = 'pending' | 'error' | 'ready';

export type FighterAges = readonly [string | null, string | null];

export interface FightScreenData {
    fight: FightRecord;
    event: EventDetailsResponse | undefined;
    phase: FightPhase;
    now: number;
    ages: FighterAges;
    stats: {
        summary: FightPredictionSummary | undefined;
        status: FightStatsStatus;
        retry: () => void;
    };
    userPick: UserEventPrediction | undefined;
}
