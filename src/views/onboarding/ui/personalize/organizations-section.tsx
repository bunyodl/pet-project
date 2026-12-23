import { View } from 'react-native';

import { OrganizationRow } from '@/views/onboarding/ui/personalize/organization-row';
import { SectionTitle } from '@/views/onboarding/ui/personalize/section-title';

import type { PersonalizeOption } from '@/shared/api/mock/personalize/personalize';

interface OrganizationsSectionProps {
    organizations: PersonalizeOption[];
    selected: string[];
    onToggle: (id: string) => void;
}

export function OrganizationsSection({
    organizations,
    selected,
    onToggle,
}: OrganizationsSectionProps) {
    return (
        <View className="gap-1">
            <SectionTitle title="Organizations" className="mb-2" />
            {organizations.map(organization => (
                <OrganizationRow
                    key={organization.id}
                    organization={organization}
                    on={selected.includes(organization.id)}
                    onToggle={() => onToggle(organization.id)}
                />
            ))}
        </View>
    );
}
