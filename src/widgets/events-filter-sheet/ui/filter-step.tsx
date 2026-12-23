import { View } from 'react-native';

import type { FilterSheetValue } from '../types/filter-sheet.type';
import { LocationRow } from './location-row';
import { OrganizationSection } from './organization-section';
import { SheetHeader } from './sheet-header';
import { SortSection } from './sort-section';

interface FilterStepProps {
    value: FilterSheetValue;
    onChange: (value: FilterSheetValue) => void;
    regionName: string | null;
    onDone: () => void;
    onPickRegion: () => void;
}

export function FilterStep({ value, onChange, regionName, onDone, onPickRegion }: FilterStepProps) {
    return (
        <View className="gap-5">
            <SheetHeader title="Filter & Sort" actionLabel="Done" onAction={onDone} />
            <SortSection value={value.sort} onChange={sort => onChange({ ...value, sort })} />
            <OrganizationSection
                value={value.organizationId}
                onChange={organizationId => onChange({ ...value, organizationId })}
            />
            <LocationRow regionName={regionName} onPress={onPickRegion} />
        </View>
    );
}
