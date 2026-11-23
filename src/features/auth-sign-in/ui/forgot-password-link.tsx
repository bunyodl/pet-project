import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function ForgotPasswordLink() {
    return (
        <FeatureGate name="forgotPassword">
            <Link href={routes.forgotPassword} replace asChild>
                <Pressable
                    role="link"
                    hitSlop={6}
                    className="min-h-8 justify-center active:opacity-70"
                >
                    <Text className="text-body-sm text-primary-text font-medium">
                        Forgot password?
                    </Text>
                </Pressable>
            </Link>
        </FeatureGate>
    );
}
