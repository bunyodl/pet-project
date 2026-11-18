/**
 * Converts pounds to kilograms.
 *
 * @param lbs - Weight in pounds
 * @returns Weight in kilograms, rounded to nearest integer
 */
export function convertLbsToKg(lbs: number): number {
    return Math.round(lbs * 0.453592);
}
