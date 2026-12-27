import { View } from 'react-native';

import { EntityLink } from '@/shared/config/entity-link';
import { Text } from '@/shared/ui/text';

import type { SearchResult } from '../types/search-result.type';
import { SearchResultLeading } from './search-result-leading';

interface SearchResultRowProps {
    result: SearchResult;
    onOpen: () => void;
}

export function SearchResultRow({ result, onOpen }: SearchResultRowProps) {
    return (
        <EntityLink
            href={result.link}
            onPress={onOpen}
            className="border-divider flex-row items-center gap-3.5 border-b py-3 active:opacity-70"
        >
            <SearchResultLeading result={result} />
            <View className="min-w-0 flex-1 gap-0.5">
                <Text numberOfLines={1} className="text-body text-ink font-semibold">
                    {result.title}
                </Text>
                {result.subtitle ? (
                    <Text numberOfLines={1} className="text-caption text-text-muted">
                        {result.subtitle}
                    </Text>
                ) : null}
            </View>
        </EntityLink>
    );
}
