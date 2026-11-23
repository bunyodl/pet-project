import { FlashList } from '@shopify/flash-list';
import { Search } from 'lucide-react-native';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import type { FloatingSelectOption } from '@/shared/ui/floating-label-select/model/types';
import { SelectOption } from '@/shared/ui/floating-label-select/ui/select-option';
import { Icon } from '@/shared/ui/icon';
import { Input } from '@/shared/ui/input';
import { PopoverContent } from '@/shared/ui/popover';
import { Spinner } from '@/shared/ui/spinner';
import { Text } from '@/shared/ui/text';

const SCROLL_THRESHOLD = 100; // pixels from bottom to trigger load more
// Web's disabled `CommandItem` (spinner icons there are muted).
const LOADING_ROW = 'flex-row items-center gap-2 rounded-sm px-2 opacity-50';

interface SelectContentProps {
    searchable: boolean;
    searchPlaceholder: string;
    searchValue: string;
    onSearchChange?: (value: string) => void;
    options: FloatingSelectOption[];
    isLoading: boolean;
    includeImage: boolean;
    listClassName?: string;
    onSelect: (option: FloatingSelectOption) => void;
    onOptionLinkPress?: (href: string) => void;
    onLoadMore?: () => void;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
}

export function SelectContent({
    searchable,
    searchPlaceholder,
    searchValue,
    onSearchChange,
    options,
    isLoading,
    includeImage,
    listClassName,
    onSelect,
    onOptionLinkPress,
    onLoadMore,
    hasNextPage,
    isFetchingNextPage,
}: SelectContentProps) {
    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
        const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
        const distanceFromBottom =
            contentSize.height - contentOffset.y - layoutMeasurement.height;
        if (
            distanceFromBottom < SCROLL_THRESHOLD &&
            hasNextPage &&
            !isFetchingNextPage
        ) {
            onLoadMore?.();
        }
    };

    return (
        <PopoverContent align="start" className="p-0" withTriggerWidth>
            {searchable && (
                <View className="border-border flex-row items-center gap-2 border-b px-3">
                    <Icon as={Search} className="size-4 shrink-0 opacity-50" />
                    <Input
                        autoFocus
                        inputMode="search"
                        autoComplete="off"
                        autoCorrect={false}
                        spellCheck={false}
                        placeholder={searchPlaceholder}
                        value={searchValue}
                        onChangeText={onSearchChange}
                        className="h-10 flex-1 rounded-none border-0 bg-transparent px-0 py-3 text-[14px] shadow-none"
                    />
                </View>
            )}
            {/* The panel body is a ScrollView already; the list scrolls by
                itself inside its bounded box (`listClassName`), so it still
                virtualises. `flexGrow: 0` lets it shrink to few options. */}
            <View className={listClassName}>
                <FlashList
                    data={options}
                    keyExtractor={option => String(option.value)}
                    renderItem={({ item }) => (
                        <Pressable
                            role="option"
                            onPress={() => onSelect(item)}
                            className="active:bg-accent rounded-sm px-4 py-3"
                        >
                            <SelectOption
                                option={item}
                                includeImage={includeImage}
                                onLinkPress={onOptionLinkPress}
                            />
                        </Pressable>
                    )}
                    ListEmptyComponent={
                        isLoading ? (
                            <View
                                aria-disabled
                                className={cn(LOADING_ROW, 'py-1.5')}
                            >
                                <Spinner className="text-muted-foreground size-4" />
                                <Text className="text-sm">Loading...</Text>
                            </View>
                        ) : (
                            <Text className="py-6 text-center text-sm">
                                No results found
                            </Text>
                        )
                    }
                    ListFooterComponent={
                        options.length > 0 && isFetchingNextPage ? (
                            <View
                                aria-disabled
                                className={cn(
                                    LOADING_ROW,
                                    'justify-center py-3',
                                )}
                            >
                                <Spinner className="text-muted-foreground size-4" />
                                <Text className="text-sm">Loading more...</Text>
                            </View>
                        ) : null
                    }
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                    nestedScrollEnabled
                    keyboardShouldPersistTaps="handled"
                    contentContainerClassName="p-1"
                    style={{ flexGrow: 0 }}
                />
            </View>
        </PopoverContent>
    );
}
