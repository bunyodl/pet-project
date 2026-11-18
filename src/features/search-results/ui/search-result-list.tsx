import { FlashList } from '@shopify/flash-list';
import { View } from 'react-native';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { Skeleton } from '@/shared/ui/skeleton';
import { Spinner } from '@/shared/ui/spinner';
import { TypographySmall } from '@/shared/ui/typography';

import type { SearchResultEntity } from '../model/types';
import { SearchResultItem } from './search-result-item';

interface SearchResultListProps {
    results: SearchResultEntity[];
    /** Whether the initial fetch is loading */
    isLoading: boolean;
    emptyMessage: string;
    tabValue: string;
    /** Whether fetching next page */
    isFetchingNextPage?: boolean;
    /** Whether there are more pages to fetch */
    hasNextPage?: boolean;
    /** Function to fetch next page */
    onLoadMore?: () => void;
    /** Callback when an item is clicked */
    onItemClick?: () => void;
}

// Web loads more within 100 px of the bottom of its 400 px list.
const END_REACHED_THRESHOLD = 100 / 400;
const SKELETON_ROWS = Array.from({ length: 10 }, (_, index) => index);

// Offset paging can return a record twice when the data shifts between pages.
function withoutDuplicates(results: SearchResultEntity[]) {
    const seen = new Set<number>();
    return results.filter(result => {
        if (seen.has(result.id)) return false;
        seen.add(result.id);
        return true;
    });
}

function RowGap() {
    return <View className="h-2" />;
}

export function SearchResultList({
    results,
    isLoading,
    emptyMessage,
    tabValue,
    isFetchingNextPage = false,
    hasNextPage = false,
    onLoadMore,
    onItemClick,
}: SearchResultListProps) {
    const endReached = useListEndReached({
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage: () => onLoadMore?.(),
        threshold: END_REACHED_THRESHOLD,
    });

    if (isLoading) {
        return (
            <View className="h-[400px] shrink gap-2 overflow-hidden pt-4">
                {SKELETON_ROWS.map(row => (
                    <View
                        key={`skeleton-${tabValue}-${row}`}
                        className="border-line-1 w-full flex-row items-center gap-4 rounded-lg border p-2"
                    >
                        <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
                        <View className="min-w-0 flex-1 flex-col gap-1">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </View>
                    </View>
                ))}
            </View>
        );
    }

    if (results.length === 0) {
        return (
            <TypographySmall className="text-tone-1 py-4 text-center">
                {emptyMessage}
            </TypographySmall>
        );
    }

    return (
        <View className="h-[400px] shrink pt-4">
            <FlashList
                data={withoutDuplicates(results)}
                keyExtractor={result => `${tabValue}-${result.id}`}
                renderItem={({ item }) => (
                    <SearchResultItem result={item} onItemClick={onItemClick} />
                )}
                ItemSeparatorComponent={RowGap}
                ListFooterComponent={
                    <ListFooter
                        isFetchingNextPage={isFetchingNextPage}
                        hasNextPage={hasNextPage}
                    />
                }
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                {...endReached}
            />
        </View>
    );
}

// `mt-2`: the web list's `gap-2` also sits above its footer.
function ListFooter({
    isFetchingNextPage,
    hasNextPage,
}: {
    isFetchingNextPage: boolean;
    hasNextPage: boolean;
}) {
    if (isFetchingNextPage) {
        return (
            <View className="mt-2 items-center justify-center py-4">
                <Spinner className="text-muted-foreground size-6" />
            </View>
        );
    }
    if (hasNextPage) return null;
    return (
        <TypographySmall className="text-tone-1 mt-2 py-2 text-center">
            No more results
        </TypographySmall>
    );
}
