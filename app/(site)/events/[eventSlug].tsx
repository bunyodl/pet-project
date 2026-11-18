import { useLocalSearchParams } from 'expo-router';

import { EventDetailsData } from '@/views/event';

export default function EventDetailsScreen() {
    const { eventSlug } = useLocalSearchParams<{ eventSlug: string }>();

    return <EventDetailsData slug={eventSlug} />;
}
