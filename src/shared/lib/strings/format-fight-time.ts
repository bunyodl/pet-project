export function formatFightTime(
    finishedAtRound: number | null | undefined,
    finishedAtTime: string | null | undefined,
): string | null {
    if (finishedAtRound == null) {
        return null;
    }
    if (!finishedAtTime) {
        return `R${finishedAtRound}`;
    }

    const match = /^(\d{1,2}):([0-5]\d)$/.exec(finishedAtTime);
    const minutes = match?.[1];
    const seconds = match?.[2];
    if (minutes === undefined || seconds === undefined) {
        return `R${finishedAtRound} ${finishedAtTime}`;
    }

    const minutesWithoutLeadingZero = parseInt(minutes, 10);

    return `R${finishedAtRound} ${String(minutesWithoutLeadingZero)}:${seconds}`;
}
