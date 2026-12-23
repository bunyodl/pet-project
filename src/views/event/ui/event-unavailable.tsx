import { OfflineScreen } from '@/widgets/offline-screen';
import { ServerErrorView } from '@/widgets/server-error';

interface EventUnavailableProps {
    offline: boolean;
    error: unknown;
    onRetry: () => void;
}

export function EventUnavailable({ offline, error, onRetry }: EventUnavailableProps) {
    return offline ? (
        <OfflineScreen onRetry={onRetry} />
    ) : (
        <ServerErrorView error={error} onRetry={onRetry} />
    );
}
