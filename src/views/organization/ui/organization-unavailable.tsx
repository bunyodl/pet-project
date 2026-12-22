import { OfflineScreen } from '@/widgets/offline-screen';
import { ServerErrorView } from '@/widgets/server-error';

type OrganizationUnavailableProps = {
    offline: boolean;
    error: unknown;
    onRetry: () => void;
};

export function OrganizationUnavailable({
    offline,
    error,
    onRetry,
}: OrganizationUnavailableProps) {
    return offline ? (
        <OfflineScreen onRetry={onRetry} />
    ) : (
        <ServerErrorView error={error} onRetry={onRetry} />
    );
}
