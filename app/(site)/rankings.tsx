import { RankingsView } from '@/views/rankings';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function RankingsRoute() {
    return <RankingsView />;
}
