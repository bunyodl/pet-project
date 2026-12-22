import { useLocalSearchParams } from 'expo-router';

import { OrganizationPage } from '@/views/organization';

export default function OrganizationRoute() {
    const { organizationSlug } = useLocalSearchParams<{
        organizationSlug: string;
    }>();

    return <OrganizationPage slug={organizationSlug} />;
}
