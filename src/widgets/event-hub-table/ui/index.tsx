import type { ReactElement } from 'react';
import { View } from 'react-native';

import { useEventsHubFilters } from '../model/use-events-hub-filters';
import { EventHubTableMobile } from './event-hub-table-mobile';
import { EventHubTableModes } from './event-hub-table-modes';
import { EventHubTableOrganizationSelector } from './event-hub-table-organization-selector';
import { EventHubTableRegionTabs } from './event-hub-table-region-tabs';

interface EventHubTableProps {
    /** The screen heading; the controls overlap its bottom by 96. */
    heading: ReactElement;
}

// The whole screen is one list: heading and controls are its header, so
// they scroll with the rows.
export function EventHubTable({ heading }: EventHubTableProps) {
    const {
        mode,
        setMode,
        regionId,
        setRegionId,
        search,
        setSearch,
        searchQuery,
    } = useEventsHubFilters();

    return (
        <EventHubTableMobile
            mode={mode}
            regionId={regionId}
            searchQuery={searchQuery}
            header={
                <View>
                    {heading}
                    <View className="-mt-24 px-4 pb-4">
                        <EventHubTableModes
                            mode={mode}
                            onModeChange={setMode}
                        />
                        <EventHubTableRegionTabs
                            regionId={regionId}
                            onRegionChange={setRegionId}
                        />
                        <EventHubTableOrganizationSelector
                            search={search}
                            onSearchChange={setSearch}
                        />
                    </View>
                </View>
            }
        />
    );
}
