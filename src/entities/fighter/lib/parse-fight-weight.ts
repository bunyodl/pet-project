/** The API sends fight weight as a number or a numeric string (spec gap). */
export function parseFightWeight(
    weight: number | string | null | undefined,
): number | null {
    if (typeof weight === 'number')
        return Number.isFinite(weight) ? weight : null;
    if (typeof weight !== 'string' || !weight.trim()) return null;

    const parsed = Number(weight);
    return Number.isFinite(parsed) ? parsed : null;
}
