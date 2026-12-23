export function runningTotal(scoredRounds: number, totalLabel: string): string {
    if (scoredRounds === 0) {
        return 'No rounds scored yet';
    }
    const rounds = scoredRounds === 1 ? 'round' : 'rounds';
    return `Your card ${totalLabel} · after ${scoredRounds} ${rounds}`;
}
