import { formatXpDelta, type SettledPick } from '@/features/xp-penalties';

import type { ResultBanner } from '../types/result-banner.type';

function rightBanner({ outcome, underdog, xpChange }: SettledPick) {
    const badge = formatXpDelta(xpChange);
    if (underdog) {
        return { message: 'Underdog called it!', badge };
    }
    return outcome === 'exact'
        ? { message: 'Winner and method right', badge }
        : { message: 'Winner right, method different', badge };
}

export function pickResultBanner(pick: SettledPick): ResultBanner {
    if (pick.outcome !== 'wrong') {
        return { ...rightBanner(pick), tone: 'win' };
    }
    if (pick.underdog) {
        return {
            message: 'Missed, but underdog picks are free',
            badge: formatXpDelta(0),
            tone: 'neutral',
        };
    }
    if (pick.floorProtected) {
        return {
            message: 'Wrong, but you’re at your floor',
            badge: 'Protected',
            tone: 'floor',
        };
    }
    return {
        message: 'Oops! You got it wrong',
        badge: formatXpDelta(pick.xpChange),
        tone: 'loss',
    };
}
