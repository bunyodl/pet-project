import { AchievementsView } from '@/views/achievements';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function MeAchievementsRoute() {
    return <AchievementsView />;
}
