import { QueryObserver, useQueryClient } from '@tanstack/react-query';
import { usePathname } from 'expo-router';
import { useEffect } from 'react';

import {
    setCrashRoute,
    setCrashUser,
} from '@/shared/lib/crash-reporting/crash-reporting';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { onSessionEnded } from '@/shared/lib/session/session-store';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

export function CrashUserSync() {
    const queryClient = useQueryClient();
    const pathname = usePathname();

    useEffect(() => {
        const observer = new QueryObserver<UserDetails | null>(queryClient, {
            queryKey: userQueryKeys.me(),
            enabled: false,
        });
        const sync = ({ data }: { data?: UserDetails | null }) =>
            setCrashUser(data?.id ?? null);
        sync(observer.getCurrentResult());
        const stopObserving = observer.subscribe(sync);
        const stopSessionWatch = onSessionEnded(() => setCrashUser(null));
        return () => {
            stopObserving();
            stopSessionWatch();
        };
    }, [queryClient]);

    useEffect(() => setCrashRoute(pathname), [pathname]);

    return null;
}
