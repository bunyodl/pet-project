import { Link } from 'expo-router';
import type { ReactNode } from 'react';

import { FIGHTER_DETAIL_FIELDS } from '../lib/fighter-detail-fields';
import type { FighterProfileResponse } from '../types/fighter-profile-response.type';

export interface FighterDetailRow {
    label: string;
    value: ReactNode;
}

interface BuildFighterDetailRowsParams {
    fighterProfile: FighterProfileResponse;
    organizationName?: string | null;
    organizationSlug?: string | null;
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

export function buildFighterDetailRows({
    fighterProfile,
    organizationName,
    organizationSlug,
    affiliation,
}: BuildFighterDetailRowsParams): FighterDetailRow[] {
    const profileRows = FIGHTER_DETAIL_FIELDS.map(field => {
        const rawValue = fighterProfile[field.key];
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
