import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function CreateAccountLine({ returnTo }: { returnTo: string }) {
    return (
        <FeatureGate name="signUp">
            <Link href={routes.signUp(returnTo)} replace asChild>
                <Pressable
                    role="link"
                    className="min-h-11 items-center justify-center pt-6"
                >
                    <Text className="text-body text-text-secondary">
                        New to Greyball?&nbsp;
                        <Text className="text-primary-text font-semibold">
                            Create Account
                        </Text>
                    </Text>
                </Pressable>
            </Link>
        </FeatureGate>
    );
}
