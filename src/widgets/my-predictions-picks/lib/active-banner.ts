import type { UserPicksFight } from '@/entities/prediction';

import { EDIT_BADGE } from '../config/picks-config';
import type { PickBannerData } from '../types/pick-row.type';
import { lastName, pickedFighter } from './pick-names';

function pickMessage(fight: UserPicksFight): string {
    const { predictedMethod, predictedWinnerId } = fight.prediction;
    if (predictedWinnerId === null) {
        return predictedMethod;
    }
    return `${lastName(pickedFighter(fight).fullName)} by ${predictedMethod}`;
}

export function activeBanner(fight: UserPicksFight): PickBannerData {
    return { message: pickMessage(fight), badge: EDIT_BADGE, tone: 'pending' };
}
