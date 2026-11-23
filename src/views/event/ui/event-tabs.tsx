import type { ReactNode } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { EVENT_TABS, type EventTab } from '../config/event-tabs';
import { isEventTab } from '../lib/is-event-tab';

type EventTabsProps = {
    tab: EventTab;
    onTabChange: (tab: EventTab) => void;
    panels: Record<EventTab, ReactNode>;
};

export function EventTabs({ tab, onTabChange, panels }: EventTabsProps) {
    return (
        <Tabs
            value={tab}
            onValueChange={value => {
                if (isEventTab(value)) onTabChange(value);
            }}
            className="mt-6 gap-0"
        >
            <TabsList className="px-4">
                {EVENT_TABS.map(item => (
                    <TabsTrigger key={item.value} value={item.value}>
                        {item.label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {EVENT_TABS.map(item => (
                <TabsContent key={item.value} value={item.value}>
                    {panels[item.value]}
                </TabsContent>
            ))}
        </Tabs>
    );
}
