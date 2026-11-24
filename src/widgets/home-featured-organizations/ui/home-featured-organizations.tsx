import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { FeaturedOrganizationsSection } from './featured-organizations-section';

export function HomeFeaturedOrganizations() {
    return (
        <FeatureGate name="organizations">
            <FeaturedOrganizationsSection />
        </FeatureGate>
    );
}
