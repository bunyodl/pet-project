import type { ReactNode } from 'react';

import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { FIGHTER_TABS, type FighterTabValue } from '../config/fighter-tabs';
import { isFighterTab } from '../lib/is-fighter-tab';

interface FighterTabsProps {
    tab: FighterTabValue;
    onTabChange: (tab: FighterTabValue) => void;
    panels: Record<FighterTabValue, ReactNode>;
}

export function FighterTabs({ tab, onTabChange, panels }: FighterTabsProps) {
    return (
        <Tabs
            value={tab}
            onValueChange={value => {
                if (isFighterTab(value)) {
                    onTabChange(value);
                }
            }}
            className="mt-7 gap-0"
        >
            <TabsList className="px-4">
                {FIGHTER_TABS.map(item => (
                    <TabsTrigger key={item.value} value={item.value}>
                        {item.label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {panels[tab]}
        </Tabs>
    );
}
