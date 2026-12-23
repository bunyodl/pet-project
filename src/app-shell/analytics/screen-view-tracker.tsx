import { usePathname, useSegments } from 'expo-router';
import { useEffect, useRef } from 'react';

import { track } from '@/shared/lib/analytics/analytics';
import { toScreenName } from '@/shared/lib/analytics/screen-name';
import { setCrashRoute } from '@/shared/lib/crash-reporting/crash-reporting';

export function ScreenViewTracker() {
    const pathname = usePathname();
    const name = toScreenName(useSegments());
    const trackedPath = useRef<string | null>(null);

    useEffect(() => {
        if (trackedPath.current === pathname) {
            return;
        }
        trackedPath.current = pathname;
        setCrashRoute(pathname);
        track('screen_view', { name });
    }, [pathname, name]);

    return null;
}
