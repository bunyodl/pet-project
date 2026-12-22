import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { FightingThisWeekSection } from './fighting-this-week-section';

export function HomeFightingThisWeek() {
    return (
        <FeatureGate name="events">
            <FeatureGate name="fighters">
                <FightingThisWeekSection />
            </FeatureGate>
        </FeatureGate>
    );
}
