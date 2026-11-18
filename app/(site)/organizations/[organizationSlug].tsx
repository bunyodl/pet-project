import { useLocalSearchParams } from 'expo-router';

import { PlaceholderView } from '@/views/placeholder';

export default function OrganizationRoute() {
    const { organizationSlug } = useLocalSearchParams<{
        organizationSlug: string;
    }>();
    return (
        <PlaceholderView title="Organization" params={{ organizationSlug }} />
    );
}
