import type { Scorecard } from '@/features/score-fight';
import { buildCard, formatScore } from '@/features/score-round';

import type { PickBannerData } from '../types/pick-row.type';

interface ScorecardBannerParams {
    card: Scorecard;
    finished: boolean;
    pickedName: string;
    fanMatchPercent: number | undefined;
}

export function isLiveCard(card: Scorecard, finished: boolean): boolean {
    return card.scoredLive && !finished;
}

function scoredRounds(card: Scorecard): number {
    return 'rounds' in card ? Math.max(0, ...card.rounds.map(({ round }) => round)) : 0;
}

export function scorecardBanner({
    card,
    finished,
    pickedName,
    fanMatchPercent,
}: ScorecardBannerParams): PickBannerData {
    if (isLiveCard(card, finished)) {
        const scored = scoredRounds(card);
        return {
            message: `Round ${String(scored)} scored · Round ${String(scored + 1)} open`,
            badge: 'Score',
            tone: 'live',
        };
    }
    const yours =
        'rounds' in card
            ? `You ${formatScore(buildCard(card.rounds, []).total)}`
            : `You picked ${pickedName}`;
    const fans = fanMatchPercent === undefined ? '' : ` · fans agree ${String(fanMatchPercent)}%`;
    return { message: `${yours}${fans}`, badge: 'Final', tone: 'win' };
}

function whenLabel(card: Scorecard, finished: boolean): string {
    if (isLiveCard(card, finished)) {
        return 'live now';
    }
    return card.scoredLive ? 'Scored live' : 'After the decision';
}

export function scorecardMeta(
    card: Scorecard,
    finished: boolean,
    eventName: string | null,
): string {
    const when = whenLabel(card, finished);
    return eventName ? `${eventName} · ${when}` : `${when.charAt(0).toUpperCase()}${when.slice(1)}`;
}
