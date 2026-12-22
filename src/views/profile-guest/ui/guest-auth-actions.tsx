import { Link } from 'expo-router';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';

export function GuestAuthActions() {
    return (
        <View className="flex-row gap-2.5">
            <FeatureGate name="signUp">
                <Link href={routes.signUp(routes.me)} asChild>
                    <Button variant="white" size="xl" className="flex-1">
                        Create Account
                    </Button>
                </Link>
            </FeatureGate>
            <FeatureGate name="signIn">
                <Link href={routes.signIn(routes.me)} asChild>
                    <Button
                        variant="text"
                        size="xl"
                        shape="default"
                        className="border-on-dark-track rounded-lg border"
                        textClassName="text-body text-on-dark font-medium"
                    >
                        Sign In
                    </Button>
                </Link>
            </FeatureGate>
        </View>
    );
}
