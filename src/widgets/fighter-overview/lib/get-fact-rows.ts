import type {
    FighterProfileResponse,
    FightingRecordDetailsResponse,
} from '@/entities/fighter';

export type FactRow = { label: string; value: string };

export function getFactRows(
    profile: FighterProfileResponse,
    record: FightingRecordDetailsResponse | undefined,
): FactRow[] {
    const rows: Array<[string, string | number | null | undefined]> = [
        ['Age', profile.age],
        ['Height', profile.height],
        ['Reach', profile.reach],
        ['Stance', record?.stance],
        ['Weight class', record?.weightClass],
        ['Born', profile.born],
        ['Fights out of', profile.fightsOutOf],
    ];

    return rows.flatMap(([label, value]) =>
        value === null || value === undefined || value === ''
            ? []
            : [{ label, value: String(value) }],
    );
}
