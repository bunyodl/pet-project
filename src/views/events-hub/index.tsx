import { useRouter } from 'expo-router';
import { type ComponentRef, useRef } from 'react';
import { View } from 'react-native';

import { EventsFilterSheet } from '@/widgets/events-filter-sheet';
import { EventsHubList } from '@/widgets/events-hub-list';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { FilterChips } from '@/shared/ui/filter-chips';
import { SafeTop } from '@/shared/ui/safe-top';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { SearchField } from '@/shared/ui/search-field';

import { CATEGORY_OPTIONS } from './config/hub-config';
import { useEventsHubState } from './model/hooks/use-events-hub-state';
import { HubHeader } from './ui/hub-header';
import { HubTabs } from './ui/hub-tabs';

export function EventsHubPage() {
    const router = useRouter();
    const hub = useEventsHubState();
    const filterRef = useRef<ComponentRef<typeof View>>(null);

    return (
        <ScreenEnter>
            <View className="bg-background flex-1">
                <SafeTop variant="large-title" />
                <HubHeader filterRef={filterRef} onOpenFilters={() => hub.setSheetOpen(true)} />
                <FeatureGate name="search">
                    <SearchField
                        className="mx-4 mt-4"
                        placeholder="Search events or cities"
                        onPress={() => router.push(routes.search)}
                    />
                </FeatureGate>
                <HubTabs value={hub.tab} onChange={hub.setTab} liveNow={hub.liveNow} />
                <View className="mt-3.5">
                    <FilterChips
                        options={CATEGORY_OPTIONS}
                        value={hub.category}
                        onValueChange={hub.setCategory}
                    />
                </View>
                <EventsHubList tab={hub.tab} filters={hub.filters} />
                <EventsFilterSheet
                    open={hub.sheetOpen}
                    onOpenChange={hub.setSheetOpen}
                    status={hub.tab === 'past' ? 'finished' : 'scheduled'}
                    value={hub.sheetFilters}
                    onChange={hub.setSheetFilters}
                    returnFocusRef={filterRef}
                />
            </View>
        </ScreenEnter>
    );
}
