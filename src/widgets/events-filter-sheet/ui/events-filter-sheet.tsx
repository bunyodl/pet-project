import { useState } from 'react';

import { useGetRegions } from '@/entities/region';

import { BottomSheet } from '@/shared/ui/bottom-sheet';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import { useFilteredEventCount } from '../model/hooks/use-filtered-event-count';
import type { FilterSheetValue, FilterStatus } from '../types/filter-sheet.type';
import { FilterStep } from './filter-step';
import { RegionStep } from './region-step';
import { ShowEventsButton } from './show-events-button';

interface EventsFilterSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    status: FilterStatus;
    value: FilterSheetValue;
    onChange: (value: FilterSheetValue) => void;
    returnFocusRef?: FocusTarget;
}

export function EventsFilterSheet({
    open,
    onOpenChange,
    status,
    value,
    onChange,
    returnFocusRef,
}: EventsFilterSheetProps) {
    const [pickingRegion, setPickingRegion] = useState(false);
    const { data: regions } = useGetRegions();
    const { data: count } = useFilteredEventCount(status, value, open);
    const regionName = regions?.regions.find(region => region.id === value.regionId)?.name ?? null;
    const setOpen = (next: boolean) => {
        if (!next) {
            setPickingRegion(false);
        }
        onOpenChange(next);
    };

    return (
        <BottomSheet
            open={open}
            onOpenChange={setOpen}
            returnFocusRef={returnFocusRef}
            cta={
                pickingRegion ? undefined : (
                    <ShowEventsButton count={count} onPress={() => setOpen(false)} />
                )
            }
        >
            {pickingRegion ? (
                <RegionStep
                    value={value.regionId}
                    onSelect={regionId => {
                        onChange({ ...value, regionId });
                        setPickingRegion(false);
                    }}
                    onBack={() => setPickingRegion(false)}
                />
            ) : (
                <FilterStep
                    value={value}
                    onChange={onChange}
                    regionName={regionName}
                    onDone={() => setOpen(false)}
                    onPickRegion={() => setPickingRegion(true)}
                />
            )}
        </BottomSheet>
    );
}
