import type { RecapShareData } from '@/features/share-card';
import { WRAPPED_COPY, type WrappedStory } from '@/features/wrapped';

export function toCaptureData({ year }: WrappedStory): RecapShareData {
    return {
        eventName: WRAPPED_COPY.brand(year.year),
        right: year.accuracy.right,
        total: year.accuracy.total,
        percent: year.accuracy.percent,
        xp: year.tierJourney.xpEarned,
        dots: [],
    };
}
