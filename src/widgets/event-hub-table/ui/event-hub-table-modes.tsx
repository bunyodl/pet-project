import { View } from 'react-native';

import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import type { EventsHubMode } from '../model/use-events-hub-filters';

const TABS = [
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'completed', label: 'Completed' },
] as const;

interface EventHubTableModesProps {
    mode: EventsHubMode;
    onModeChange: (mode: EventsHubMode) => void;
}

export function EventHubTableModes({
    mode,
    onModeChange,
}: EventHubTableModesProps) {
    const handleTabChange = (value: string) => {
        const tab = TABS.find(item => item.value === value);
        if (tab && tab.value !== mode) {
            onModeChange(tab.value);
        }
    };

    return (
        <View className="items-center py-8">
            <Tabs
                value={mode}
                onValueChange={handleTabChange}
                className="w-full max-w-[532px]"
            >
                <TabsList className="border-border bg-muted h-14 w-full gap-4 rounded-lg border p-3">
                    {TABS.map(tab => (
                        <TabsTrigger
                            key={tab.value}
                            value={tab.value}
                            className="h-10 max-w-[250px] self-center rounded-md py-4.75 data-[state=active]:shadow-sm"
                            textClassName="data-[state=inactive]:text-muted-foreground text-base font-medium"
                        >
                            {tab.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
        </View>
    );
}
