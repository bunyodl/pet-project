import { Search } from 'lucide-react-native';
import { useState } from 'react';
import { Keyboard, View } from 'react-native';

import {
    SearchResultsPopover,
    type TabValue,
    useInfiniteEvents,
    useInfiniteFighters,
    useInfiniteOrganizations,
} from '@/features/search-results';

import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import { Icon } from '@/shared/ui/icon';
import { Input } from '@/shared/ui/input';
import { TypographyH1 } from '@/shared/ui/typography';

import { useDebounce } from './model/hooks/use-debounce';

const INITIAL_PAGE_SIZE = 10;
const PAGE_SIZE = 5;

export function Hero() {
    const [searchQuery, setSearchQuery] = useState('');
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<TabValue>('fighters');
    // Opened by the keyboard search key: shows the helper while text is short
    const [openedViaButton, setOpenedViaButton] = useState(false);

    const debouncedQuery = useDebounce(searchQuery, 700);
    const hasSearchQuery = searchQuery.length >= 2;
    const isDebouncing = searchQuery !== debouncedQuery && hasSearchQuery;
    const showSearchHelper = openedViaButton && !hasSearchQuery;

    const options = (tab: TabValue) => ({
        searchQuery: debouncedQuery,
        enabled: activeTab === tab,
        initialPageSize: INITIAL_PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });
    const fighters = useInfiniteFighters(options('fighters'));
    const organizations = useInfiniteOrganizations(options('organizations'));
    const events = useInfiniteEvents(options('events'));
    const withDebounce = <T extends { isLoading: boolean }>(query: T) => ({
        ...query,
        isLoading: query.isLoading || isDebouncing,
    });

    const handleChangeText = (value: string) => {
        setSearchQuery(value);
        if (value.length >= 2) {
            setOpenedViaButton(false);
            setIsPopoverOpen(true);
        } else if (!openedViaButton) {
            setIsPopoverOpen(false);
        }
    };

    const handleSubmit = () => {
        setOpenedViaButton(true);
        setIsPopoverOpen(true);
    };

    const handleOpenChange = (open: boolean) => {
        setIsPopoverOpen(open);
        if (!open) {
            setOpenedViaButton(false);
            // Web: a click outside the box also blurs the input
            Keyboard.dismiss();
        }
    };

    return (
        <View className="relative min-h-[320px] items-center justify-center px-6">
            <HeroBackgroundDecor />
            <View className="w-full items-center gap-4">
                <TypographyH1 className="w-full text-center">
                    {'Making Combat\nSports Accessible to All'}
                </TypographyH1>
                <View className="w-full">
                    <SearchResultsPopover
                        fighters={withDebounce(fighters)}
                        organizations={withDebounce(organizations)}
                        events={withDebounce(events)}
                        activeTab={activeTab}
                        onActiveTabChange={setActiveTab}
                        isOpen={isPopoverOpen}
                        onOpenChange={handleOpenChange}
                        hasSearchQuery={!showSearchHelper}
                    >
                        <View className="greyball-border border-border bg-subtle flex-row items-center border px-4 py-2">
                            <Icon
                                as={Search}
                                className="text-muted-foreground size-[18px]"
                            />
                            <Input
                                value={searchQuery}
                                onChangeText={handleChangeText}
                                onSubmitEditing={handleSubmit}
                                returnKeyType="search"
                                submitBehavior="submit"
                                placeholder="Search fighters, organizations, or events"
                                placeholderTextColorClassName="accent-tone-7"
                                className="bg-subtle text-secondary h-[40px] flex-1 border-0 px-1 text-xs shadow-none"
                            />
                        </View>
                    </SearchResultsPopover>
                </View>
            </View>
        </View>
    );
}
