import { formatXpDelta } from './format-xp';

interface MissedPrediction {
    isUnderdogPick: boolean | null;
    xpEarned: number;
}

interface MissedPickBanner {
    message: string;
    badge: string;
    tone: 'loss' | 'neutral';
}

const NO_POINTS = 'NP';

export function missedPickBanner({ isUnderdogPick, xpEarned }: MissedPrediction): MissedPickBanner {
    if (isUnderdogPick) {
        return {
            message: 'Missed, but underdog picks are free',
            badge: formatXpDelta(0),
            tone: 'neutral',
        };
    }
    return {
        message: 'Oops! You got it wrong',
        badge: xpEarned < 0 ? formatXpDelta(xpEarned) : NO_POINTS,
        tone: 'loss',
    };
}
