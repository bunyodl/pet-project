import { useLocalSearchParams } from 'expo-router';

import { EventPage } from '@/views/event';

export default function EventDetailsScreen() {
    const { eventSlug } = useLocalSearchParams<{ eventSlug: string }>();

    return <EventPage slug={eventSlug} />;
}
