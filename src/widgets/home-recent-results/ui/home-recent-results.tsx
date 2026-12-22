import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { RecentResultsSection } from './recent-results-section';

export function HomeRecentResults() {
    return (
        <FeatureGate name="events">
            <FeatureGate name="fighters">
                <RecentResultsSection />
            </FeatureGate>
        </FeatureGate>
    );
}
