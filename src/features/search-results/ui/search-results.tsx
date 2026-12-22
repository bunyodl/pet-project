import { useState } from 'react';
import { View } from 'react-native';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { track } from '@/shared/lib/analytics/analytics';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { FilterChips } from '@/shared/ui/filter-chips';

import { SEARCH_SCOPES } from '../config/search-scopes';
import { useSearchResults } from '../model/hooks/use-search-results';
import type { SearchScope } from '../types/search-scope.type';
import { SearchNoMatches } from './search-no-matches';
import { SearchOffline } from './search-offline';
import { SearchResultList } from './search-result-list';
import { SearchSkeleton } from './search-skeleton';

type SearchResultsProps = {
    query: string;
    pending: boolean;
    onOpen: () => void;
};

export function SearchResults({ query, pending, onOpen }: SearchResultsProps) {
    const [scope, setScope] = useState<SearchScope>('all');
    const online = useIsOnline();
    const results = useSearchResults({ query, scope });
    const loading = pending || results.isLoading;
    const hasRows = results.rows.length > 0;
    const resultCount = results.rows.filter(
        row => row.type === 'result',
    ).length;

    return (
        <View className="flex-1">
            <View className="mt-4">
                <FilterChips
                    options={SEARCH_SCOPES}
                    value={scope}
                    onValueChange={setScope}
                />
            </View>
            {results.hasError && online ? (
                <Banner
                    variant="error"
                    className="mx-4 mt-4"
                    title="Search Failed"
                    message="We could not load every result. Try again in a moment."
                    action={
                        <Button
                            size="sm"
                            variant="outline"
                            onPress={results.retry}
                        >
                            Retry
                        </Button>
                    }
                />
            ) : null}
            {hasRows ? (
                <SearchResultList
                    rows={results.rows}
                    hasNextPage={results.hasNextPage}
                    isFetchingNextPage={results.isFetchingNextPage}
                    fetchNextPage={results.fetchNextPage}
                    onOpen={() => {
                        track('search', { scope, result_count: resultCount });
                        onOpen();
                    }}
                />
            ) : !online ? (
                <SearchOffline onRetry={results.retry} />
            ) : loading ? (
                <SearchSkeleton />
            ) : results.hasError ? null : (
                <SearchNoMatches query={query} />
            )}
        </View>
    );
}
