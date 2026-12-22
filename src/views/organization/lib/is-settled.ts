import type { UseQueryResult } from '@tanstack/react-query';

export function isSettled(query: UseQueryResult): boolean {
    return (
        query.data !== undefined ||
        query.error !== null ||
        query.fetchStatus === 'paused'
    );
}
