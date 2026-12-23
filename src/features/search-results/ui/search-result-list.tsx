import { FlashList } from '@shopify/flash-list';
import { View } from 'react-native';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { Spinner } from '@/shared/ui/spinner';

import type { SearchListRow } from '../types/search-list-row.type';
import { SearchGroupTitle } from './search-group-title';
import { SearchResultRow } from './search-result-row';

interface SearchResultListProps {
    rows: SearchListRow[];
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
    onOpen: () => void;
}

export function SearchResultList({
    rows,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    onOpen,
}: SearchResultListProps) {
    const endReached = useListEndReached({
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    });

    return (
        <FlashList
            data={rows}
            keyExtractor={row => row.key}
            getItemType={row => row.type}
            renderItem={({ item }) =>
                item.type === 'title' ? (
                    <SearchGroupTitle title={item.title} />
                ) : (
                    <SearchResultRow result={item.result} onOpen={onOpen} />
                )
            }
            ListFooterComponent={
                isFetchingNextPage ? (
                    <View className="items-center py-4">
                        <Spinner className="size-6" />
                    </View>
                ) : null
            }
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            contentContainerClassName="px-4 pt-2 pb-8"
            {...endReached}
        />
    );
}
