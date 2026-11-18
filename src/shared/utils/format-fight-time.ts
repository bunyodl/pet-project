/**
 * Formats the structured fight finish fields for display.
 *
 * @param finishedAtRound - Round in which the fight ended (e.g., 2).
 * @param finishedAtTime - Elapsed time into that round as zero-padded mm:ss
 * (e.g., "04:59").
 * @returns Formatted string such as "R2 4:59", "R4" for round-only
 * stoppages, or null without a round.
 */
export function formatFightTime(
    finishedAtRound: number | null | undefined,
    finishedAtTime: string | null | undefined,
): string | null {
    if (finishedAtRound == null) return null;
    if (!finishedAtTime) return `R${finishedAtRound}`;

    const match = /^(\d{1,2}):([0-5]\d)$/.exec(finishedAtTime);
    const minutes = match?.[1];
    const seconds = match?.[2];
    if (minutes === undefined || seconds === undefined) {
        return `R${finishedAtRound} ${finishedAtTime}`;
    }

    // Remove leading zero from minutes
    const formattedMinutes = parseInt(minutes, 10);

    return `R${finishedAtRound} ${String(formattedMinutes)}:${seconds}`;
}
