import { View } from 'react-native';

import type { HubTab } from '@/widgets/events-hub-list';

import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { TAB_OPTIONS } from '../config/hub-config';

interface HubTabsProps {
    value: HubTab;
    onChange: (tab: HubTab) => void;
    liveNow: boolean;
}

export function HubTabs({ value, onChange, liveNow }: HubTabsProps) {
    return (
        <View className="px-4 pt-4">
            <Tabs
                variant="track"
                value={value}
                onValueChange={next => {
                    const tab = TAB_OPTIONS.find(option => option.value === next);
                    if (tab) {
                        onChange(tab.value);
                    }
                }}
            >
                <TabsList>
                    {TAB_OPTIONS.map(option => (
                        <TabsTrigger
                            key={option.value}
                            value={option.value}
                            className="flex-1"
                            live={option.value === 'live' && liveNow}
                        >
                            {option.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
        </View>
    );
}
