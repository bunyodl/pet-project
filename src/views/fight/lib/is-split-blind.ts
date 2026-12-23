interface IsSplitBlindParams {
    blindPick: boolean;
    canPredict: boolean;
    picked: boolean;
}

export function isSplitBlind({ blindPick, canPredict, picked }: IsSplitBlindParams): boolean {
    return blindPick && canPredict && !picked;
}
