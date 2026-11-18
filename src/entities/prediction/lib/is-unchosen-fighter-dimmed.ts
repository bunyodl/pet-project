interface IsUnchosenFighterDimmedParams {
    fighterId: number;
    predictedWinnerId: number | null | undefined;
    /** False once the official result is in. Pick dimming then yields to the result. */
    isResultPending: boolean;
}

/**
 * Whether this fighter should render at reduced opacity because the user
 * picked the other fighter.
 *
 * Applies only while the result is still pending (active picks). After the
 * result is published, the loser is dimmed by the outcome and the winner
 * returns to full opacity. Draw / No Contest picks leave both columns full.
 */
export function isUnchosenFighterDimmed({
    fighterId,
    predictedWinnerId,
    isResultPending,
}: IsUnchosenFighterDimmedParams): boolean {
    if (!isResultPending) {
        return false;
    }

    return predictedWinnerId != null && predictedWinnerId !== fighterId;
}
