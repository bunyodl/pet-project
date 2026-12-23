const MINUS = '\u2212';

export function formatXp(value: number): string {
    return value.toLocaleString('en-US');
}

export function formatSigned(value: number): string {
    if (value > 0) {
        return `+${formatXp(value)}`;
    }
    if (value < 0) {
        return `${MINUS}${formatXp(-value)}`;
    }
    return '0';
}

export function formatXpDelta(value: number): string {
    return `${formatSigned(value)} XP`;
}
