import { useLocalSearchParams } from 'expo-router';

import { EventPage } from '@/views/event';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function EventDetailsScreen() {
    const { eventSlug } = useLocalSearchParams<{ eventSlug: string }>();

    return <EventPage slug={eventSlug} />;
}
