import { useFeature } from '@/shared/hooks/use-feature';

import { getCountdownStage } from '../lib/get-countdown-stage';
import { getLiveBoutMock } from '../lib/get-live-bout-mock';
import { usePickedCount } from '../model/hooks/use-picked-count';
import type { FeaturedEventData } from '../types/featured-event-data.type';
import { FeaturedEventCard } from './featured-event-card';

type FeaturedEventReadyProps = {
    event: FeaturedEventData;
    now: number;
    guardPredict: (action: () => void) => void;
};

export function FeaturedEventReady({
    event,
    now,
    guardPredict,
}: FeaturedEventReadyProps) {
    const liveRounds = useFeature('liveRounds');
    const stage = getCountdownStage(event.startsAt, now);
    const picked = usePickedCount(
        event.slug,
        stage === 'soon' && event.predictionsOpen,
    );
    const liveBout =
        liveRounds.source === 'mock' ? getLiveBoutMock(event.boutCount) : null;

    return (
        <FeaturedEventCard
            event={event}
            now={now}
            picked={picked}
            liveBout={liveBout}
            guardPredict={guardPredict}
        />
    );
}
