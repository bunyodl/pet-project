import { Link } from 'expo-router';
import type { ReactNode } from 'react';

import type { FighterProfileResponse } from '../types/fighter-profile-response.type';
import { FIGHTER_DETAIL_FIELDS } from './fighter-detail-fields';

export interface FighterDetailRow {
    label: string;
    value: ReactNode;
}

interface BuildFighterDetailRowsParams {
    fighterProfile: FighterProfileResponse;
    /** Promotion the fighter competes in, from the selected fighting record. */
    organizationName?: string | null;
    organizationSlug?: string | null;
    /** Gym or team the fighter trains with. Not the same as the promotion. */
    affiliation?: string | null;
}

function buildPromotionValue(
    organizationName?: string | null,
    organizationSlug?: string | null,
): ReactNode {
    if (!organizationName) return null;
    if (!organizationSlug) return organizationName;

    return (
        <Link href={`/organizations/${organizationSlug}`}>
            {organizationName}
        </Link>
    );
}

/**
 * Builds the label/value rows of the fighter detail card.
 * Rows without a value are omitted.
 */
export function buildFighterDetailRows({
    fighterProfile,
    organizationName,
    organizationSlug,
    affiliation,
}: BuildFighterDetailRowsParams): FighterDetailRow[] {
    const profileRows = FIGHTER_DETAIL_FIELDS.map(field => {
        const rawValue = fighterProfile[field.key];
        // Only strings (or null) pass: the numeric `age` never shows, as on
        // the live site.
        const value =
            typeof rawValue === 'string' || rawValue === null
                ? field.formatter
                    ? field.formatter(rawValue)
                    : rawValue
                : null;
        return { label: field.label, value };
    });

    const rows: FighterDetailRow[] = [
        {
            label: 'Promotion',
            value: buildPromotionValue(organizationName, organizationSlug),
        },
        ...profileRows,
        { label: 'Team', value: affiliation ?? null },
    ];

    return rows.filter(row => row.value != null && row.value !== '');
}
