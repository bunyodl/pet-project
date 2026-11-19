import { useLocalSearchParams } from 'expo-router';

import { OrganizationDetailsPage } from '@/views/organization';

export default function OrganizationRoute() {
    const { organizationSlug } = useLocalSearchParams<{
        organizationSlug: string;
    }>();

    return <OrganizationDetailsPage slug={organizationSlug} />;
}
