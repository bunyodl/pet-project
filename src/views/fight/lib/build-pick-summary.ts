import type { UserEventPrediction } from '@/entities/prediction';

import type { FightRecord } from '../types/fight-record.type';
import { getLastName } from './get-last-name';

type PickSummary = {
    label: string;
    isRight: boolean;
};

type BuildPickSummaryParams = {
    pick: UserEventPrediction;
    fight: FightRecord;
};

export function buildPickSummary({
    pick,
    fight,
}: BuildPickSummaryParams): PickSummary {
    const picked = [fight.fighter1, fight.fighter2].find(
        ({ id }) => id === pick.predictedWinnerId,
    );
    const isRight = pick.predictedWinnerId === fight.winnerId;
    const outcome = picked?.fullName
        ? `${getLastName(picked.fullName)} by ${pick.predictedMethod}`
        : pick.predictedMethod;

    return { label: `Your pick: ${outcome}`, isRight };
}
