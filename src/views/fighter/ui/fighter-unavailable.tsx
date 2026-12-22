import { OfflineScreen } from '@/widgets/offline-screen';
import { ServerErrorView } from '@/widgets/server-error';

type FighterUnavailableProps = {
    offline: boolean;
    error: unknown;
    onRetry: () => void;
};

export function FighterUnavailable({
    offline,
    error,
    onRetry,
}: FighterUnavailableProps) {
    return offline ? (
        <OfflineScreen onRetry={onRetry} />
    ) : (
        <ServerErrorView error={error} onRetry={onRetry} />
    );
}
