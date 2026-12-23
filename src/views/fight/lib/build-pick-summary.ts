import type { UserEventPrediction } from '@/entities/prediction';

import { getLastName } from '@/shared/lib/strings/get-last-name';

import type { FightRecord } from '../types/fight-record.type';

interface PickSummary {
    label: string;
    isRight: boolean;
}

interface BuildPickSummaryParams {
    pick: UserEventPrediction;
    fight: FightRecord;
}

export function buildPickSummary({ pick, fight }: BuildPickSummaryParams): PickSummary {
    const picked = [fight.fighter1, fight.fighter2].find(({ id }) => id === pick.predictedWinnerId);
    const isRight = pick.predictedWinnerId === fight.winnerId;
    const outcome = picked?.fullName
        ? `${getLastName(picked.fullName)} by ${pick.predictedMethod}`
        : pick.predictedMethod;

    return { label: `Your pick: ${outcome}`, isRight };
}
