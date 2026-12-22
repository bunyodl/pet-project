import { Info } from 'lucide-react-native';
import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { EmptyState } from '@/shared/ui/empty-state';

import { getStartTime } from '../lib/get-start-time';
import { EventScheduleSection } from './event-schedule-section';
import { EventVenueSection } from './event-venue-section';
import { EventWatchSection } from './event-watch-section';

export function EventDetailsTab({ event }: { event: EventDetailsResponse }) {
    const start = getStartTime(event);
    const hasVenue = Boolean(event.venue || event.location);

    if (!start && !hasVenue && event.mediaLinks.length === 0) {
        return (
            <EmptyState
                icon={Info}
                title="Details Coming Soon"
                message="The schedule, venue and where to watch appear here once they are announced."
                className="px-8 pt-14"
            />
        );
    }

    return (
        <View className="gap-6.5 px-4 pt-6 pb-10">
            {start ? <EventScheduleSection start={start} /> : null}
            {event.mediaLinks.length > 0 ? (
                <EventWatchSection links={event.mediaLinks} />
            ) : null}
            {hasVenue ? (
                <EventVenueSection
                    venue={event.venue}
                    location={event.location}
                />
            ) : null}
        </View>
    );
}
