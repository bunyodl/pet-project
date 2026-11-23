import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { ConnectedAccountsContent } from './connected-accounts-content';

export function ConnectedAccounts() {
    return (
        <FeatureGate name="googleSignIn">
            <ConnectedAccountsContent />
        </FeatureGate>
    );
}
