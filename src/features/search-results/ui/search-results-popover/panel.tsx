import type { LayoutPosition } from '@rn-primitives/hooks';
import { useWindowDimensions, View } from 'react-native';

import { useFloatingFit } from '@/shared/ui/popover';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { SEARCH_TABS } from '../../config/search-tabs';
import type { SearchResultsPopoverProps } from '../../types/search-results-popover.type';
import { SearchResultList } from '../search-result-list';
import { SearchHelper } from './search-helper';

const SIDE_OFFSET = 6;
const SIDE_MARGIN = 24;

type PanelProps = Omit<
    SearchResultsPopoverProps,
    'isOpen' | 'onOpenChange' | 'children'
> & { anchor: LayoutPosition; onItemClick: () => void };

export function Panel({
    anchor,
    activeTab,
    onActiveTabChange,
    hasSearchQuery = true,
    onItemClick,
    ...states
}: PanelProps) {
    const window = useWindowDimensions();
    // No content size passed: the panel stays below and gets shorter.
    const { maxHeight } = useFloatingFit(anchor, null, 'bottom', SIDE_OFFSET);
    const width = window.width - SIDE_MARGIN * 2;
    const centred = anchor.pageX + anchor.width / 2 - width / 2;
    const left = Math.min(Math.max(centred, 0), window.width - width);
    const top = anchor.pageY + anchor.height + SIDE_OFFSET;
    const tab =
        SEARCH_TABS.find(item => item.value === activeTab) ?? SEARCH_TABS[0];
    const state = states[tab.value];

    return (
        <View
            className="border-line-1 bg-background absolute rounded-2xl border p-4 shadow-md"
            style={{ top, left, width, maxHeight }}
        >
            {hasSearchQuery ? (
                <Tabs
                    value={activeTab}
                    onValueChange={value => {
                        const next = SEARCH_TABS.find(
                            item => item.value === value,
                        );
                        if (next) onActiveTabChange(next.value);
                    }}
                    className="w-full shrink"
                >
                    <TabsList className="border-line-1 bg-surface-3 h-auto w-full justify-between gap-2 self-auto rounded-lg border p-2">
                        {SEARCH_TABS.map(item => (
                            <TabsTrigger
                                key={item.value}
                                value={item.value}
                                className="data-[state=active]:bg-background rounded-lg p-2"
                                textClassName="data-[state=active]:text-foreground"
                            >
                                {item.title}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    <SearchResultList
                        results={state.data}
                        isLoading={state.isLoading}
                        isFetchingNextPage={state.isFetchingNextPage}
                        hasNextPage={state.hasNextPage}
                        onLoadMore={state.fetchNextPage}
                        emptyMessage={tab.empty}
                        tabValue={tab.value}
                        onItemClick={onItemClick}
                    />
                </Tabs>
            ) : (
                <SearchHelper />
            )}
        </View>
    );
}
