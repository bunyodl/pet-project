import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { GuestPromptSection } from './guest-prompt-section';

export function HomeGuestPrompt() {
    return (
        <FeatureGate name="guestPrompt">
            <FeatureGate name="predictions">
                <FeatureGate name="signUp">
                    <GuestPromptSection />
                </FeatureGate>
            </FeatureGate>
        </FeatureGate>
    );
}
