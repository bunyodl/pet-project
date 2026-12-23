import { ExploreFightersView } from '@/views/explore-fighters';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function ExploreFightersRoute() {
    return <ExploreFightersView />;
}
