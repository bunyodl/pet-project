import type { FighterProfileResponse } from '@/entities/fighter';

import {
    formatHeight,
    formatReach,
    formatWeightClass,
} from '@/shared/lib/units/format-units';
import type { UnitSystem } from '@/shared/lib/units/unit-system';
import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

export type FactRow = { label: string; value: string };

export function getFactRows(
    profile: FighterProfileResponse,
    record: FightingRecordDetailsResponse | undefined,
    units: UnitSystem,
): FactRow[] {
    const rows: Array<[string, string | number | null | undefined]> = [
        ['Age', profile.age],
        ['Height', formatHeight(profile.height, units)],
        ['Reach', formatReach(profile.reach, units)],
        ['Stance', record?.stance],
        ['Weight class', formatWeightClass(record?.weightClass)],
        ['Born', profile.born],
        ['Fights out of', profile.fightsOutOf],
    ];

    return rows.flatMap(([label, value]) =>
        value === null || value === undefined || value === ''
            ? []
            : [{ label, value: String(value) }],
    );
}
