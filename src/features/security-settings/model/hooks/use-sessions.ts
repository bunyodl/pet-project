import { useQuery } from '@tanstack/react-query';

import { listSessions } from '@/features/security-settings/api/list-sessions';
import { SESSIONS_GC_TIME_MS } from '@/features/security-settings/config/sessions-cache';
import { toSessionItems } from '@/features/security-settings/lib/to-session-items';
import { securityQueryKeys } from '@/features/security-settings/model/query-keys';

export function useSessions() {
    return useQuery({
        queryKey: securityQueryKeys.sessions(),
        queryFn: listSessions,
        select: toSessionItems,
        gcTime: SESSIONS_GC_TIME_MS,
        meta: { persist: false },
    });
}
