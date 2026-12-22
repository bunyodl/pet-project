import { AchievementsView } from '@/views/achievements';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function MeAchievementsRoute() {
    return <AchievementsView />;
}
