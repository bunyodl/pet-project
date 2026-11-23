import { ScrollView } from 'react-native';

import { useGetRegions } from '@/entities/region';

import { OptionCard, OptionCardGroup } from '@/shared/ui/option-card';

import {
    ANY_REGION,
    REGION_LIST_MAX_HEIGHT,
} from '../config/filter-sheet-config';

type RegionPickerProps = {
    value: number | null;
    onSelect: (regionId: number | null) => void;
};

export function RegionPicker({ value, onSelect }: RegionPickerProps) {
    const { data } = useGetRegions();

    return (
        <ScrollView style={{ maxHeight: REGION_LIST_MAX_HEIGHT }}>
            <OptionCardGroup aria-label="Location">
                <OptionCard
                    title={ANY_REGION}
                    selected={value === null}
                    onSelect={() => onSelect(null)}
                />
                {data?.regions.map(region => (
                    <OptionCard
                        key={region.id}
                        title={region.name}
                        selected={value === region.id}
                        onSelect={() => onSelect(region.id)}
                    />
                ))}
            </OptionCardGroup>
        </ScrollView>
    );
}
