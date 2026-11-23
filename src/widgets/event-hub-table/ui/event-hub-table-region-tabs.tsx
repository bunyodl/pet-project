import { ChevronDown, ChevronUp } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { useGetRegions } from '@/entities/region';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Skeleton } from '@/shared/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

const SKELETON_WIDTHS = [
    108, 84, 76, 84, 120, 92, 105, 80, 72, 88, 144, 104, 140,
];

interface EventHubTableRegionTabsProps {
    regionId: string;
    onRegionChange: (regionId: string) => void;
}

export function EventHubTableRegionTabs({
    regionId,
    onRegionChange,
}: EventHubTableRegionTabsProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { data: regionsData, isLoading } = useGetRegions();

    const regionTabs = [
        { value: 'all', label: 'All' },
        ...(regionsData?.regions.map(region => ({
            value: String(region.id),
            label: region.name,
        })) ?? []),
    ];

    if (isLoading) {
        return (
            <View className="flex-row items-center border-t py-4">
                <View className="w-full flex-row flex-nowrap items-center gap-2 overflow-hidden">
                    {SKELETON_WIDTHS.map((width, index) => (
                        <Skeleton
                            // biome-ignore lint/suspicious/noArrayIndexKey: fixed placeholder list
                            key={index}
                            className="h-10 shrink-0 rounded-full"
                            style={{ width }}
                        />
                    ))}
                </View>
            </View>
        );
    }

    const list = (
        <TabsList
            className={cn(
                'bg-background h-auto justify-start gap-3 p-0',
                isExpanded && 'flex-wrap',
            )}
        >
            {regionTabs.map(tab => (
                <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="border-border h-10 flex-none rounded-full border px-4 data-[state=active]:border-transparent"
                    textClassName="text-sm font-semibold"
                >
                    {tab.label}
                </TabsTrigger>
            ))}
        </TabsList>
    );

    return (
        <View className="flex-row items-start gap-3 border-t py-4">
            <Tabs
                value={regionId}
                onValueChange={onRegionChange}
                className="min-w-0 flex-1"
            >
                {isExpanded ? (
                    list
                ) : (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                    >
                        {list}
                    </ScrollView>
                )}
            </Tabs>
            {regionTabs.length > 11 ? (
                <Pressable
                    onPress={() => setIsExpanded(prev => !prev)}
                    role="button"
                    aria-label={
                        isExpanded ? 'Show fewer regions' : 'Show all regions'
                    }
                    aria-expanded={isExpanded}
                    className="border-border bg-background rounded-full border p-[9px]"
                >
                    <Icon
                        as={isExpanded ? ChevronUp : ChevronDown}
                        className="text-foreground size-5"
                    />
                </Pressable>
            ) : null}
        </View>
    );
}
