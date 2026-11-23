import { formatDateOnly } from '@/shared/utils/date-only/format-date-only';

import type { FighterProfileResponse } from '../types/fighter-profile-response.type';

export interface FighterDetailField {
    label: string;
    key: keyof FighterProfileResponse;
    formatter?: (value: string | null) => string | null;
}

/**
 * Configuration for fighter detail fields to display.
 * Order determines display order in the card.
 */
export const FIGHTER_DETAIL_FIELDS: FighterDetailField[] = [
    { label: 'Nickname', key: 'nickname' },
    { label: 'Age', key: 'age' },
    { label: 'Date of birth', key: 'dateOfBirth', formatter: formatDateOnly },
    { label: 'Height', key: 'height' },
    { label: 'Reach', key: 'reach' },
    { label: 'Born', key: 'born' },
    { label: 'Fighting out of', key: 'fightsOutOf' },
];
