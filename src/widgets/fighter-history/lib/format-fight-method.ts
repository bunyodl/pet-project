interface FightMethodSource {
    result?: string | null;
    lead?: string | null;
    finishedAtRound?: number | null;
    finishedAtTime?: string | null;
}

const LEADING_ZERO_MINUTES = /^0(?=\d:)/;

function formatMethod(result: string | null, lead: string | null) {
    if (!result) {
        return lead;
    }
    if (!lead || lead === result) {
        return result;
    }

    const prefix = `${result}, `;
    const detail = lead.startsWith(prefix) ? lead.slice(prefix.length) : lead;

    return `${result} (${detail})`;
}

function formatFinish(round: number | null, time: string | null) {
    if (!round) {
        return null;
    }

    return time
        ? `R${String(round)} ${time.replace(LEADING_ZERO_MINUTES, '')}`
        : `R${String(round)}`;
}

export function formatFightMethod(fight: FightMethodSource): string | null {
    const parts = [
        formatMethod(fight.result?.trim() || null, fight.lead?.trim() || null),
        formatFinish(fight.finishedAtRound ?? null, fight.finishedAtTime ?? null),
    ].filter(Boolean);

    return parts.length > 0 ? parts.join(' · ') : null;
}
