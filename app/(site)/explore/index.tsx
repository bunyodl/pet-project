import { ExplorePage } from '@/views/explore';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function ExploreRoute() {
    return <ExplorePage />;
}
