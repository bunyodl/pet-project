import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import type { PickChoice } from '../types/predict-pick.type';
import { buildPickLine } from './build-pick-line';

export function buildLockAnnouncement(fight: FightDetailsResponse, pick: PickChoice): string {
    const line = buildPickLine(fight, pick);
    return line ? `Locked in: ${line}` : 'Pick locked in';
}
