import { SafeTop } from '@/shared/ui/safe-top';
import { ServerErrorEmptyState } from '@/shared/ui/server-error-empty-state';

import { errorCode } from '../lib/error-code';

interface ProfileLoadErrorProps {
    error: unknown;
    onRetry: () => void;
}

export function ProfileLoadError({ error, onRetry }: ProfileLoadErrorProps) {
    return (
        <>
            <SafeTop />
            <ServerErrorEmptyState errorCode={errorCode(error)} onRetry={onRetry} />
        </>
    );
}
