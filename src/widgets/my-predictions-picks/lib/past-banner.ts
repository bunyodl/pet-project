import { missedPickBanner } from '@/features/xp-penalties';

import type { UserPicksFight } from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

import type { PickBannerData } from '../types/pick-row.type';

const NO_VALUE = '—';

export function pastBanner({ prediction }: UserPicksFight): PickBannerData {
    const xp = `+${String(prediction.xpEarned)} XP`;

    if (prediction.isVoided) {
        return { message: 'Pick voided', badge: NO_VALUE, tone: 'neutral' };
    }
    if (prediction.isWinnerCorrect === null) {
        return { message: 'Result pending', badge: NO_VALUE, tone: 'neutral' };
    }
    if (!prediction.isWinnerCorrect && isFeatureEnabled('penalties')) {
        return missedPickBanner(prediction);
    }
    if (!prediction.isWinnerCorrect) {
        return { message: 'Oops! You got it wrong', badge: 'NP', tone: 'loss' };
    }
    if (prediction.isUnderdogPick) {
        return { message: 'Underdog called it!', badge: xp, tone: 'win' };
    }
    if (prediction.isMethodCorrect) {
        return { message: 'Woohoo! Winner and method', badge: xp, tone: 'win' };
    }
    return {
        message: 'Winner right, method different',
        badge: xp,
        tone: 'win',
    };
}
