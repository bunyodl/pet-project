import { RankingsView } from '@/views/rankings';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function RankingsRoute() {
    return <RankingsView />;
}
