import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { RecentSearches, useSearchHistory } from '@/features/search-history';
import { MIN_QUERY_LENGTH, SearchResults } from '@/features/search-results';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { SEARCH_DEBOUNCE_MS } from './config/search-debounce';
import { useDebounce } from './model/hooks/use-debounce';
import { useLeaveSearch } from './model/hooks/use-leave-search';
import { SearchTopBar } from './ui/search-top-bar';

export function SearchView() {
    const { q } = useLocalSearchParams<{ q?: string }>();
    const [text, setText] = useState(q ?? '');
    const history = useSearchHistory();
    const leaveSearch = useLeaveSearch();
    const query = text.trim();
    const debouncedQuery = useDebounce(query, SEARCH_DEBOUNCE_MS);

    return (
        <ScreenEnter>
            <View className="bg-background flex-1">
                <SearchTopBar value={text} onChangeText={setText} onCancel={leaveSearch} />
                {query.length < MIN_QUERY_LENGTH ? (
                    <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
                        <RecentSearches
                            recents={history.recents}
                            onPick={setText}
                            onRemove={history.remove}
                            onClear={history.clear}
                        />
                    </ScrollView>
                ) : (
                    <SearchResults
                        query={debouncedQuery}
                        pending={query !== debouncedQuery}
                        onOpen={() => history.add(query)}
                    />
                )}
            </View>
        </ScreenEnter>
    );
}
