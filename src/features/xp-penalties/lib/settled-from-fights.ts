import type { UserPicksFight } from '@/entities/prediction';

import type { PickOutcome, SettledPick } from '../types/settled-pick.type';

function outcomeOf({
    isWinnerCorrect,
    isMethodCorrect,
}: UserPicksFight['prediction']): PickOutcome {
    if (!isWinnerCorrect) {
        return 'wrong';
    }
    return isMethodCorrect ? 'exact' : 'winner';
}

export function settledFromFights(fights: readonly UserPicksFight[]): SettledPick[] {
    return fights
        .filter(({ prediction }) => prediction.isWinnerCorrect !== null)
        .map(({ prediction }) => ({
            outcome: outcomeOf(prediction),
            underdog: prediction.isUnderdogPick === true,
            xpChange: prediction.xpEarned,
            floorProtected: false,
        }));
}
