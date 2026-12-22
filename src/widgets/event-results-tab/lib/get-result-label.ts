import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { BOUT_PREFIXES } from '../config/result-sections';

const FALLBACK_LABEL = 'Bout';

export function getResultLabel(fight: FightDetailsResponse): string {
    const parts = [BOUT_PREFIXES[fight.cardType], fight.weightClass];

    return parts.filter(Boolean).join(' · ') || FALLBACK_LABEL;
}
