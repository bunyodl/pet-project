export function lockRoundError(error: Error, round: number): string {
    return error.message === `Round ${round} is locked.`
        ? 'This round is locked.'
        : "We couldn't lock this round. Try again.";
}
