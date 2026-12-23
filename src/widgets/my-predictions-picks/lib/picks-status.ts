import type { PicksStatus } from '../types/pick-row.type';

interface PicksStatusParams {
    offline: boolean;
    loading: boolean;
    failed: boolean;
    empty: boolean;
}

export function picksStatus({ offline, loading, failed, empty }: PicksStatusParams): PicksStatus {
    if (offline) {
        return 'offline';
    }
    if (loading) {
        return 'loading';
    }
    return failed && empty ? 'error' : 'ready';
}
