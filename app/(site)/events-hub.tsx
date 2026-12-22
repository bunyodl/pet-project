import { EventsHubPage } from '@/views/events-hub';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function EventsHubRoute() {
    return <EventsHubPage />;
}
