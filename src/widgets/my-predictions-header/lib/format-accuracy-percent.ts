const FRACTION_MAX = 1;

export function formatAccuracyPercent(accuracy: number): string {
    const percent = accuracy <= FRACTION_MAX ? accuracy * 100 : accuracy;
    return `${percent.toFixed(1)}%`;
}
