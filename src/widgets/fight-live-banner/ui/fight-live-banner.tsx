import { formatCountdown, getScoringRules } from '@/features/score-round';

import { getRoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring-phase';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import { useFeature } from '@/shared/hooks/use-feature';
import { useNow } from '@/shared/hooks/use-now';

import { CLOCK_STEP_MS } from '../config/live-banner';
import { useLiveRound } from '../model/hooks/use-live-round';
import type { FightLiveBannerProps } from '../types/fight-live-banner-props.type';
import { LiveBannerRow } from './live-banner-row';

export function FightLiveBanner({
    fightId,
    discipline,
    roundCount,
    startsAt,
    eventFinished,
    forcePhase,
    className,
    onScore,
}: FightLiveBannerProps) {
    const scoring = useFeature('roundScoringLive');
    const now = useNow(CLOCK_STEP_MS);
    const request = { fightId, roundCount: roundCount ?? 0 };
    const phase =
        getFeatureSource('liveRounds') === 'mock'
            ? getRoundScoringPhase({ ...request, startsAt, eventFinished, forcePhase, now })
            : 'before';
    const { data } = useLiveRound({ ...request, phase });

    if (!scoring.enabled || getScoringRules(discipline) !== 'rounds') {
        return null;
    }
    if (!data || now >= data.nextRoundStartsAt) {
        return null;
    }

    return (
        <LiveBannerRow
            round={data.endedRound}
            countdown={formatCountdown(data.nextRoundStartsAt, now)}
            className={className}
            onPress={() => onScore(data.endedRound)}
        />
    );
}
