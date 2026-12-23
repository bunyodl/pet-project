import { View } from 'react-native';

import type { HubFilters, HubTab } from '../types/hub-list.type';
import { LivePanel } from './live-panel';
import { PastPanel } from './past-panel';
import { TabPanel } from './tab-panel';
import { UpcomingPanel } from './upcoming-panel';

interface EventsHubListProps {
    tab: HubTab;
    filters: HubFilters;
}

export function EventsHubList({ tab, filters }: EventsHubListProps) {
    return (
        <View className="flex-1">
            <TabPanel active={tab === 'upcoming'}>
                <UpcomingPanel filters={filters} />
            </TabPanel>
            <TabPanel active={tab === 'live'}>
                <LivePanel filters={filters} />
            </TabPanel>
            <TabPanel active={tab === 'past'}>
                <PastPanel filters={filters} />
            </TabPanel>
        </View>
    );
}
