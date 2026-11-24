import type { FollowGuard } from '@/features/follow';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { FeaturedOrganizationsSection } from './featured-organizations-section';

type HomeFeaturedOrganizationsProps = {
    guard: FollowGuard;
};

export function HomeFeaturedOrganizations({
    guard,
}: HomeFeaturedOrganizationsProps) {
    return (
        <FeatureGate name="organizations">
            <FeaturedOrganizationsSection guard={guard} />
        </FeatureGate>
    );
}
