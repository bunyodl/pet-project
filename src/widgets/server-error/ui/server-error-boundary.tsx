import type { ErrorBoundaryProps } from 'expo-router';

import { captureError } from '@/shared/lib/crash-reporting/crash-reporting';

import { ServerErrorView } from './server-error-view';

export function ServerErrorBoundary({ error, retry }: ErrorBoundaryProps) {
    captureError(error, { boundary: 'route' });

    return <ServerErrorView error={error} onRetry={() => void retry()} />;
}
