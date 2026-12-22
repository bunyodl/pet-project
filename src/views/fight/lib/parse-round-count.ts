export function parseRoundCount(rounds: string | null): number | null {
    const count = Number.parseInt(rounds ?? '', 10);
    return count > 0 ? count : null;
}
