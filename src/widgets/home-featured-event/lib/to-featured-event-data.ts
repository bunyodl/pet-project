import {
    type EventDetailsResponse,
    type EventSummaryResponse,
    getEventStartTime,
} from '@/entities/event';
import { getPredictionLockDate } from '@/entities/prediction';

import type { FeaturedEventData } from '../types/featured-event-data.type';
import { formatEventWhen } from './format-event-when';
import { countBouts, getMainEventTitle } from './get-main-event-title';

export function toFeaturedEventData(
    event: EventSummaryResponse,
    details: EventDetailsResponse | undefined,
    predictionsFeatureOn: boolean,
): FeaturedEventData {
    const fightCards = details?.fightCards ?? [];
    const startsAt = getEventStartTime(event);
    const lockAt = getPredictionLockDate(event.startsAt, event.time);

    return {
        slug: event.slug,
        name: event.name,
        title: getMainEventTitle(fightCards) ?? event.name,
        imageUri: event.posterURI ?? event.bannerURI,
        featured: event.featured,
        startsAt,
        lockAt: lockAt ? lockAt.getTime() : null,
        ...formatEventWhen(event),
        boutCount: countBouts(fightCards),
        predictionsOpen: predictionsFeatureOn && event.predictionsEnabled,
    };
}
