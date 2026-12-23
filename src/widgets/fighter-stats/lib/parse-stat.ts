const MAX_PERCENT = 100;
const DECIMALS = 10;

function toNumber(text: string): number | null {
    if (text === '') {
        return null;
    }
    const value = Number(text);

    return Number.isFinite(value) && value >= 0 ? value : null;
}

export function parseStatNumber(value: string | null): number | null {
    return value === null ? null : toNumber(value.trim());
}

export function parseStatPercent(value: string | null): number | null {
    const parsed = value === null ? null : toNumber(value.trim().replace(/%$/, '').trim());

    return parsed === null ? null : Math.min(MAX_PERCENT, Math.round(parsed));
}

export function formatStatNumber(value: number): string {
    return String(Math.round(value * DECIMALS) / DECIMALS);
}
