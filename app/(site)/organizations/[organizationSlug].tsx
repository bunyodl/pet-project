import { useLocalSearchParams } from 'expo-router';

import { OrganizationPage } from '@/views/organization';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function OrganizationRoute() {
    const { organizationSlug } = useLocalSearchParams<{
        organizationSlug: string;
    }>();

    return <OrganizationPage slug={organizationSlug} />;
}
