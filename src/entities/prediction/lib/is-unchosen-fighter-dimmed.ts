interface IsUnchosenFighterDimmedParams {
    fighterId: number;
    predictedWinnerId: number | null | undefined;
    isResultPending: boolean;
}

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
