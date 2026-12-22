import { ScrollView, View } from 'react-native';

import { useUpcomingEvents } from '../model/hooks/use-upcoming-events';
import { UpcomingEventCard } from './upcoming-event-card';
import { UpcomingEventsError } from './upcoming-events-error';
import { UpcomingEventsHeader } from './upcoming-events-header';
import { UpcomingEventsLoading } from './upcoming-events-loading';

export function UpcomingEventsSection() {
    const state = useUpcomingEvents();

    if (state.status === 'empty') {
        return null;
    }

    return (
        <View
            role="region"
            aria-label="Upcoming Events"
            className="gap-3.5 pt-9"
        >
            <UpcomingEventsHeader />
            {state.status === 'loading' ? <UpcomingEventsLoading /> : null}
            {state.status === 'error' ? (
                <UpcomingEventsError onRetry={state.retry} />
            ) : null}
            {state.status === 'ready' ? (
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerClassName="gap-3 px-4"
                >
                    {state.events.map(event => (
                        <UpcomingEventCard key={event.id} event={event} />
                    ))}
                </ScrollView>
            ) : null}
        </View>
    );
}
