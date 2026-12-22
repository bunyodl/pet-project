import { useLocalSearchParams } from 'expo-router';

import { EventPage } from '@/views/event';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function EventDetailsScreen() {
    const { eventSlug } = useLocalSearchParams<{ eventSlug: string }>();

    return <EventPage slug={eventSlug} />;
}
