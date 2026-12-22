import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { UpcomingEventsSection } from './upcoming-events-section';

export function HomeUpcomingEvents() {
    return (
        <FeatureGate name="events">
            <UpcomingEventsSection />
        </FeatureGate>
    );
}
