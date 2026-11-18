import type { LayoutPosition } from '@rn-primitives/hooks';
import { Portal } from '@rn-primitives/portal';
import { Search } from 'lucide-react-native';
import {
    type ComponentRef,
    type ReactNode,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react';
import {
    BackHandler,
    Keyboard,
    Pressable,
    useWindowDimensions,
    View,
} from 'react-native';

import type { ArrayValues } from '@/shared/types/utility-types';
import { Icon } from '@/shared/ui/icon';
import { useFloatingFit } from '@/shared/ui/popover';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { TypographyP, TypographySmall } from '@/shared/ui/typography';

import type { SearchResultEntity } from '../model/types';
import { SearchResultList } from './search-result-list';

const TABS = [
    { value: 'fighters', title: 'Fighters', empty: 'No fighters found' },
    {
        value: 'organizations',
        title: 'Organizations',
        empty: 'No organizations found',
    },
    { value: 'events', title: 'Events', empty: 'No events found' },
] as const;

export type TabValue = ArrayValues<typeof TABS>['value'];

const SIDE_OFFSET = 6;
const SIDE_MARGIN = 24;

interface InfiniteQueryState {
    data: SearchResultEntity[];
    isLoading: boolean;
    isFetchingNextPage: boolean;
    hasNextPage: boolean;
    fetchNextPage: () => void;
}

interface SearchResultsPopoverProps {
    fighters: InfiniteQueryState;
    organizations: InfiniteQueryState;
    events: InfiniteQueryState;
    activeTab: TabValue;
    onActiveTabChange: (tab: TabValue) => void;
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    /** Whether user has typed enough characters to search */
    hasSearchQuery?: boolean;
    /** The search box the panel opens under */
    children: ReactNode;
}

function measureInto(
    view: ComponentRef<typeof View> | null,
    setAnchor: (anchor: LayoutPosition) => void,
) {
    view?.measure((_x, _y, width, height, pageX, pageY) => {
        setAnchor({ pageX, pageY, width, height });
    });
}

// Web: a non-modal Radix popover anchored to the search box. The app draws
// the panel in the portal host, placed from the box's window frame. Four
// press layers around the box close it, so the box keeps focus and keyboard.
export function SearchResultsPopover({
    isOpen,
    onOpenChange,
    children,
    ...panelProps
}: SearchResultsPopoverProps) {
    const anchorRef = useRef<ComponentRef<typeof View>>(null);
    const [anchor, setAnchor] = useState<LayoutPosition | null>(null);
    const portalName = useId();

    // The box can move when the keyboard opens and the page scrolls to it.
    useEffect(() => {
        if (!isOpen) return;
        const remeasure = () => measureInto(anchorRef.current, setAnchor);
        remeasure();
        const shown = Keyboard.addListener('keyboardDidShow', remeasure);
        const hidden = Keyboard.addListener('keyboardDidHide', remeasure);
        return () => {
            shown.remove();
            hidden.remove();
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const back = BackHandler.addEventListener('hardwareBackPress', () => {
            onOpenChange(false);
            return true;
        });
        return () => back.remove();
    }, [isOpen, onOpenChange]);

    return (
        <>
            <View
                ref={anchorRef}
                collapsable={false}
                onLayout={() => measureInto(anchorRef.current, setAnchor)}
            >
                {children}
            </View>
            {isOpen && anchor ? (
                <Portal name={portalName}>
                    <DismissLayers
                        anchor={anchor}
                        onDismiss={() => onOpenChange(false)}
                    />
                    <Panel
                        anchor={anchor}
                        onItemClick={() => {
                            Keyboard.dismiss();
                            onOpenChange(false);
                        }}
                        {...panelProps}
                    />
                </Portal>
            ) : null}
        </>
    );
}

function DismissLayers({
    anchor: { pageX, pageY, width, height },
    onDismiss,
}: {
    anchor: LayoutPosition;
    onDismiss: () => void;
}) {
    const layers = {
        above: { top: 0, left: 0, right: 0, height: pageY },
        below: { top: pageY + height, left: 0, right: 0, bottom: 0 },
        left: { top: pageY, height, left: 0, width: pageX },
        right: { top: pageY, height, left: pageX + width, right: 0 },
    };
    return Object.entries(layers).map(([key, frame]) => (
        <Pressable
            key={key}
            accessible={false}
            onPressIn={onDismiss}
            className="absolute"
            style={frame}
        />
    ));
}

type PanelProps = Omit<
    SearchResultsPopoverProps,
    'isOpen' | 'onOpenChange' | 'children'
> & { anchor: LayoutPosition; onItemClick: () => void };

function Panel({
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
    const tab = TABS.find(item => item.value === activeTab) ?? TABS[0];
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
                        const next = TABS.find(item => item.value === value);
                        if (next) onActiveTabChange(next.value);
                    }}
                    className="w-full shrink"
                >
                    <TabsList className="border-line-1 bg-surface-3 h-auto w-full justify-between gap-2 self-auto rounded-lg border p-2">
                        {TABS.map(item => (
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

function SearchHelper() {
    return (
        <View className="items-center justify-center gap-3 py-8">
            <Icon as={Search} className="text-muted-foreground size-10" />
            <View>
                <TypographyP className="text-foreground text-center font-medium">
                    Start typing to search
                </TypographyP>
                <TypographySmall className="text-muted-foreground text-center">
                    Search for fighters, organizations, or events
                </TypographySmall>
            </View>
        </View>
    );
}
