import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';

import { LOAD_ERROR_MESSAGE } from '../../config/explore-organizations-config';
import { buildSummary } from '../../lib/build-summary';
import { toOrganizationItem } from '../../lib/to-organization-item';
import { useOrganizationsQuery } from './use-organizations-query';

export function useExploreOrganizations() {
    const query = useOrganizationsQuery();
    const { refreshing, onRefresh } = usePullToRefresh(query.refetch);

    let errorMessage: string | null = null;
    if (query.organizations.length === 0) {
        if (query.error) {
            errorMessage = LOAD_ERROR_MESSAGE;
        } else if (query.waitsOffline) {
            errorMessage = OFFLINE_ACTION_MESSAGE;
        }
    }

    return {
        items: query.organizations.map(toOrganizationItem),
        summary: query.total === null ? null : buildSummary(query.total),
        isLoading: query.isLoading && query.organizations.length === 0,
        errorMessage,
        hasNextPage: query.hasNextPage,
        isFetchingNextPage: query.isFetchingNextPage,
        fetchNextPage: query.fetchNextPage,
        refetch: query.refetch,
        refreshing,
        onRefresh,
    };
}
