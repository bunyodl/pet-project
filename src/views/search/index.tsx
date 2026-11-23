import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { RecentSearches, useSearchHistory } from '@/features/search-history';
import { MIN_QUERY_LENGTH, SearchResults } from '@/features/search-results';

import { routes } from '@/shared/config/routes';
import { useDebounce } from '@/shared/hooks/use-debounce';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { SEARCH_DEBOUNCE_MS } from './config/search-debounce';
import { SearchTopBar } from './ui/search-top-bar';

function leaveSearch() {
    if (router.canGoBack()) router.back();
    else router.replace(routes.explore.index);
}

export function SearchView() {
    const [text, setText] = useState('');
    const history = useSearchHistory();
    const query = text.trim();
    const debouncedQuery = useDebounce(query, SEARCH_DEBOUNCE_MS);

    return (
        <ScreenEnter>
            <View className="bg-background flex-1">
                <SearchTopBar
                    value={text}
                    onChangeText={setText}
                    onCancel={leaveSearch}
                />
                {query.length < MIN_QUERY_LENGTH ? (
                    <ScrollView
                        keyboardShouldPersistTaps="handled"
                        keyboardDismissMode="on-drag"
                    >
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
