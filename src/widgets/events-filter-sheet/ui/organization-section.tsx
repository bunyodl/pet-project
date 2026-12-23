import { View } from 'react-native';

import { FilterChips } from '@/shared/ui/filter-chips';
import { Text } from '@/shared/ui/text';

import { useHubOrganizations } from '../model/hooks/use-hub-organizations';

interface OrganizationSectionProps {
    value: number | null;
    onChange: (organizationId: number | null) => void;
}

export function OrganizationSection({ value, onChange }: OrganizationSectionProps) {
    const { data } = useHubOrganizations();
    if (!data || data.length === 0) {
        return null;
    }

    const options = data.map(org => ({
        value: String(org.id),
        label: org.fullName,
    }));
    const toggle = (selected: string) =>
        onChange(Number(selected) === value ? null : Number(selected));

    return (
        <View className="gap-2.5">
            <Text className="text-body-sm font-semibold">Organization</Text>
            <FilterChips
                className="-mx-5"
                options={options}
                value={value === null ? '' : String(value)}
                onValueChange={toggle}
            />
        </View>
    );
}
