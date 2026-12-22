import { ExploreOrganizationsView } from '@/views/explore-organizations';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function ExploreOrganizationsRoute() {
    return <ExploreOrganizationsView />;
}
