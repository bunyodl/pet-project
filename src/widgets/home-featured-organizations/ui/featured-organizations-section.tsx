import { View } from 'react-native';

import type { FollowGuard } from '@/features/follow';

import { Text } from '@/shared/ui/text';

import { useFeaturedOrganizations } from '../model/hooks/use-featured-organizations';
import { FeaturedOrganizationsError } from './featured-organizations-error';
import { FeaturedOrganizationsLoading } from './featured-organizations-loading';
import { OrganizationRow } from './organization-row';

type FeaturedOrganizationsSectionProps = {
    guard: FollowGuard;
};

export function FeaturedOrganizationsSection({
    guard,
}: FeaturedOrganizationsSectionProps) {
    const state = useFeaturedOrganizations();

    if (state.status === 'empty') {
        return null;
    }

    return (
        <View
            role="region"
            aria-label="Featured Organizations"
            className="gap-1.5 px-4 pt-9"
        >
            <Text
                role="heading"
                aria-level={2}
                className="text-section mb-2 font-semibold"
            >
                Featured Organizations
            </Text>
            {state.status === 'loading' ? (
                <FeaturedOrganizationsLoading />
            ) : null}
            {state.status === 'error' ? (
                <FeaturedOrganizationsError onRetry={state.retry} />
            ) : null}
            {state.status === 'ready'
                ? state.organizations.map(organization => (
                      <OrganizationRow
                          key={organization.slug}
                          organization={organization}
                          guard={guard}
                      />
                  ))
                : null}
        </View>
    );
}
