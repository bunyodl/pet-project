export function formatRecord(wins: number, losses: number) {
    if (wins === 0 && losses === 0) {
        return '0';
    }

    return `${String(wins)}-${String(losses)}`;
}
