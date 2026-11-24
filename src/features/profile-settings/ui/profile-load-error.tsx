import { SafeTop } from '@/shared/ui/safe-top';
import { ServerErrorEmptyState } from '@/shared/ui/server-error-empty-state';

type ProfileLoadErrorProps = { error: unknown; onRetry: () => void };

function errorCode(error: unknown): string {
    return error instanceof Error && 'status' in error
        ? String(error.status)
        : 'unknown';
}

export function ProfileLoadError({ error, onRetry }: ProfileLoadErrorProps) {
    return (
        <>
            <SafeTop />
            <ServerErrorEmptyState
                errorCode={errorCode(error)}
                onRetry={onRetry}
            />
        </>
    );
}
