export function lockRoundError(error: Error, round: number): string {
    return error.message === `Round ${round} is locked.`
        ? 'This round is locked.'
        : 'Could not lock the round. Please try again.';
}
