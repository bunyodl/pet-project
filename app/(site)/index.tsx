import { HomePage } from '@/views/home';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function HomeRoute() {
    return <HomePage />;
}
