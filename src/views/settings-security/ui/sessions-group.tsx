import { LAST_ACTIVE_STEP_MS } from '@/views/settings-security/config/security-view';
import { SectionError } from '@/views/settings-security/ui/section-error';
import { SessionRow } from '@/views/settings-security/ui/session-row';
import { SkeletonRow } from '@/views/settings-security/ui/skeleton-row';

import {
    SESSIONS_FAILED_MESSAGE,
    useRevokeSession,
    useSessions,
} from '@/features/security-settings';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { useNow } from '@/shared/hooks/use-now';
import { SettingsGroup } from '@/shared/ui/settings-group';

export function SessionsGroup() {
    const online = useIsOnline();
    const now = useNow(LAST_ACTIVE_STEP_MS);
    const { data: sessions, isError, refetch } = useSessions();
    const { revoke } = useRevokeSession();

    return (
        <SettingsGroup title="Active Sessions">
            {sessions ? (
                sessions.map(session => (
                    <SessionRow
                        key={session.id}
                        session={session}
                        now={now}
                        online={online}
                        onSignOut={revoke}
                    />
                ))
            ) : isError ? (
                <SectionError
                    message={SESSIONS_FAILED_MESSAGE}
                    onRetry={() => void refetch()}
                />
            ) : (
                [<SkeletonRow key="first" />, <SkeletonRow key="second" />]
            )}
        </SettingsGroup>
    );
}
