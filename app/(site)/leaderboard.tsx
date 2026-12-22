import { LeaderboardView } from '@/views/leaderboard';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function LeaderboardRoute() {
    return <LeaderboardView />;
}
