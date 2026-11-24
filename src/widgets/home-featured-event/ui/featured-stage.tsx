import { Countdown } from '@/shared/ui/countdown';

import type { CountdownStage } from '../lib/get-countdown-stage';
import { getLockLine } from '../lib/get-lock-line';
import type {
    FeaturedEventData,
    LiveBout,
} from '../types/featured-event-data.type';
import { FeaturedLiveStatus } from './featured-live-status';

const CELLS_ONLY = 'bg-transparent p-0';

type FeaturedStageProps = {
    event: FeaturedEventData;
    startsAt: number;
    stage: Exclude<CountdownStage, 'none'>;
    now: number;
    picked: number | null;
    liveBout: LiveBout | null;
};

function getLiveDetail(event: FeaturedEventData, liveBout: LiveBout | null) {
    const mainCard = event.timeText ? `Main card at ${event.timeText}` : null;
    const bout = liveBout
        ? `Bout ${liveBout.current} of ${liveBout.total}`
        : null;
    return [bout, mainCard].filter(Boolean).join(' · ') || null;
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
        return <FeaturedLiveStatus detail={getLiveDetail(event, liveBout)} />;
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
