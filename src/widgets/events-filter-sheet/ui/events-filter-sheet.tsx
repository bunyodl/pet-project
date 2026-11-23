import { useState } from 'react';
import { View } from 'react-native';

import { useGetRegions } from '@/entities/region';

import { BottomSheet } from '@/shared/ui/bottom-sheet';
import { Button } from '@/shared/ui/button';

import { useFilteredEventCount } from '../model/hooks/use-filtered-event-count';
import type {
    FilterSheetValue,
    FilterStatus,
} from '../types/filter-sheet.type';
import { LocationRow } from './location-row';
import { OrganizationSection } from './organization-section';
import { RegionPicker } from './region-picker';
import { SheetHeader } from './sheet-header';
import { SortSection } from './sort-section';

type EventsFilterSheetProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    status: FilterStatus;
    value: FilterSheetValue;
    onChange: (value: FilterSheetValue) => void;
};

function countLabel(count: number | undefined) {
    if (count === undefined) return 'Show Events';
    return `Show ${count} ${count === 1 ? 'Event' : 'Events'}`;
}

export function EventsFilterSheet({
    open,
    onOpenChange,
    status,
    value,
    onChange,
}: EventsFilterSheetProps) {
    const [pickingRegion, setPickingRegion] = useState(false);
    const { data: regions } = useGetRegions();
    const { data: count } = useFilteredEventCount(status, value, open);
    const regionName =
        regions?.regions.find(region => region.id === value.regionId)?.name ??
        null;
    const setOpen = (next: boolean) => {
        if (!next) setPickingRegion(false);
        onOpenChange(next);
    };

    return (
        <BottomSheet
            open={open}
            onOpenChange={setOpen}
            cta={
                pickingRegion ? undefined : (
                    <Button size="cta" onPress={() => setOpen(false)}>
                        {countLabel(count)}
                    </Button>
                )
            }
        >
            {pickingRegion ? (
                <View className="gap-3.5">
                    <SheetHeader
                        title="Location"
                        actionLabel="Back"
                        onAction={() => setPickingRegion(false)}
                    />
                    <RegionPicker
                        value={value.regionId}
                        onSelect={regionId => {
                            onChange({ ...value, regionId });
                            setPickingRegion(false);
                        }}
                    />
                </View>
            ) : (
                <View className="gap-5">
                    <SheetHeader
                        title="Filter & Sort"
                        actionLabel="Done"
                        onAction={() => setOpen(false)}
                    />
                    <SortSection
                        value={value.sort}
                        onChange={sort => onChange({ ...value, sort })}
                    />
                    <OrganizationSection
                        value={value.organizationId}
                        onChange={organizationId =>
                            onChange({ ...value, organizationId })
                        }
                    />
                    <LocationRow
                        regionName={regionName}
                        onPress={() => setPickingRegion(true)}
                    />
                </View>
            )}
        </BottomSheet>
    );
}
