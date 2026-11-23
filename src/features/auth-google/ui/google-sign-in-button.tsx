import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { GoogleSignInContent } from './google-sign-in-content';

export function GoogleSignInButton() {
    return (
        <FeatureGate name="googleSignIn">
            <GoogleSignInContent />
        </FeatureGate>
    );
}
