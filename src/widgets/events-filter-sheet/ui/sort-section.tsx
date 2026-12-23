import { View } from 'react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { FilterChips } from '@/shared/ui/filter-chips';
import { Text } from '@/shared/ui/text';

import { SORT_OPTIONS } from '../config/filter-sheet-config';
import type { FilterSort } from '../types/filter-sheet.type';

interface SortSectionProps {
    value: FilterSort;
    onChange: (sort: FilterSort) => void;
}

export function SortSection({ value, onChange }: SortSectionProps) {
    const options = SORT_OPTIONS.filter(
        option => option.value !== 'followed' || isFeatureEnabled('follow'),
    );
    if (options.length < 2) {
        return null;
    }

    return (
        <View className="gap-2.5">
            <Text className="text-body-sm font-semibold">Sort by</Text>
            <FilterChips
                className="-mx-5"
                options={options}
                value={value}
                onValueChange={onChange}
            />
        </View>
    );
}
