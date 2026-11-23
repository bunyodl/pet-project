import { Platform } from 'react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

import type { SocialProvider } from '../../config/providers';

export function useSocialProviders(): SocialProvider[] {
    const providers: SocialProvider[] = [];
    if (Platform.OS === 'ios' && isFeatureEnabled('appleSignIn')) {
        providers.push('apple');
    }
    if (isFeatureEnabled('googleSignIn')) {
        providers.push('google');
    }
    return providers;
}
