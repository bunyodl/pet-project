import { formatFightTime } from '@/shared/lib/strings/format-fight-time';

interface FightMethodSource {
    result?: string | null;
    lead?: string | null;
    finishedAtRound?: number | null;
    finishedAtTime?: string | null;
}

const UNSPECIFIED = 'Result Unspecified';
const SPACES = /\s+/g;
const REGEX_SPECIAL = /[.*+?^${}()|[\]\\]/g;

function clean(text: string | null | undefined): string | null {
    return text?.replace(SPACES, ' ').trim() || null;
}

function methodDetail(result: string, lead: string): string | null {
    const word = result.replace(REGEX_SPECIAL, '\\$&');
    const resultWord = new RegExp(`^${word} | ${word}$`, 'i');
    const details = lead
        .split(',')
        .map(part => part.trim())
        .filter(part => part.toLowerCase() !== result.toLowerCase())
        .map(part => part.replace(resultWord, '').trim())
        .filter(Boolean);

    return details.length > 0 ? [...new Set(details)].join(', ') : null;
}

function formatMethod(result: string | null, lead: string | null): string | null {
    if (!result) {
        return lead;
    }
    const detail = lead ? methodDetail(result, lead) : null;

    return detail ? `${result} (${detail})` : result;
}

export function formatFightMethod(fight: FightMethodSource): string | null {
    const result = clean(fight.result);
    const parts = [
        formatMethod(result === UNSPECIFIED ? null : result, clean(fight.lead)),
        formatFightTime(fight.finishedAtRound || null, fight.finishedAtTime),
    ].filter(Boolean);

    return parts.length > 0 ? parts.join(' · ') : null;
}
