import { getQueryClient } from '@/shared/api/query-client';
import { isDevRoutesEnabled } from '@/shared/lib/dev-routes';

export const STARTUP_MARKS = [
    'jsStart',
    'providersMounted',
    'fontsReady',
    'firstRouteRendered',
    'firstDataPainted',
] as const;

export type StartupMark = (typeof STARTUP_MARKS)[number];

export const DEV_QUERY_ROOT = 'dev';

const marks = new Map<StartupMark, number>();
let watchingData = false;

function watchFirstData() {
    watchingData = true;
    const unsubscribe = getQueryClient()
        .getQueryCache()
        .subscribe(event => {
            if (
                event.type === 'updated' &&
                event.action.type === 'success' &&
                event.query.queryKey[0] !== DEV_QUERY_ROOT
            ) {
                markStartup('firstDataPainted');
                unsubscribe();
            }
        });
}

export function markStartup(name: StartupMark): void {
    if (!isDevRoutesEnabled() || marks.has(name)) {
        return;
    }
    marks.set(name, performance.now());
    if (!watchingData) {
        watchFirstData();
    }
}

export function readStartupMarks(): { name: StartupMark; at: number | null }[] {
    return STARTUP_MARKS.map(name => ({ name, at: marks.get(name) ?? null }));
}
