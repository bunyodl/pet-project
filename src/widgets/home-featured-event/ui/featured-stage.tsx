import { Countdown } from '@/shared/ui/countdown';

import { CELLS_ONLY } from '../config/featured-event-config';
import type { CountdownStage } from '../lib/get-countdown-stage';
import { getLiveDetail } from '../lib/get-live-detail';
import { getLockLine } from '../lib/get-lock-line';
import type { FeaturedEventData, LiveBout } from '../types/featured-event-data.type';
import { FeaturedLiveStatus } from './featured-live-status';

interface FeaturedStageProps {
    event: FeaturedEventData;
    startsAt: number;
    stage: Exclude<CountdownStage, 'none'>;
    now: number;
    picked: number | null;
    liveBout: LiveBout | null;
}

export function FeaturedStage({
    event,
    startsAt,
    stage,
    now,
    picked,
    liveBout,
}: FeaturedStageProps) {
    if (stage === 'live') {
        return <FeaturedLiveStatus detail={getLiveDetail(liveBout)} />;
    }

    const subline =
        stage === 'soon' && event.predictionsOpen
            ? getLockLine({
                  lockAt: event.lockAt,
                  now,
                  picked,
                  total: event.boutCount,
              })
            : null;

    return (
        <Countdown
            startsAt={startsAt}
            now={now}
            subline={subline ?? undefined}
            className={CELLS_ONLY}
        />
    );
}
