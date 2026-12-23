import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function SecurityLink() {
    return (
        <FeatureGate name="securitySettings">
            <Link href={routes.settings.security} asChild>
                <Pressable role="link" className="min-h-11 justify-center active:opacity-70">
                    <Text className="text-body-sm text-text-muted">
                        {'Email, password and two-factor are in '}
                        <Text className="text-body-sm text-primary-text font-semibold">
                            Security
                        </Text>
                    </Text>
                </Pressable>
            </Link>
        </FeatureGate>
    );
}
