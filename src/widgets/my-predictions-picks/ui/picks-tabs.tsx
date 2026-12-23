import { View } from 'react-native';

import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import type { PicksTab } from '../types/pick-row.type';

interface PicksTabsProps {
    tab: PicksTab;
    tabs: readonly { value: PicksTab; label: string }[];
    onChange: (tab: PicksTab) => void;
}

export function PicksTabs({ tab, tabs, onChange }: PicksTabsProps) {
    return (
        <View className="mx-4 mt-6.5">
            <Tabs
                variant="track"
                value={tab}
                onValueChange={next => {
                    const match = tabs.find(item => item.value === next);
                    if (match) {
                        onChange(match.value);
                    }
                }}
            >
                <TabsList aria-label="Picks">
                    {tabs.map(item => (
                        <TabsTrigger key={item.value} value={item.value}>
                            {item.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
        </View>
    );
}
