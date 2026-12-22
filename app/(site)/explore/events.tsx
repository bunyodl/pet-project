import { ExploreEventsView } from '@/views/explore-events';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function ExploreEventsRoute() {
    return <ExploreEventsView />;
}
