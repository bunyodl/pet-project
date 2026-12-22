import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function AuthActions() {
    const guestHref = isFeatureEnabled('personalize')
        ? routes.personalize
        : routes.home;

    return (
        <View className="mt-auto gap-2.5">
            <FeatureGate name="signUp">
                <Link href={routes.signUp()} asChild>
                    <Button size="cta">Create an Account</Button>
                </Link>
            </FeatureGate>
            <Link href={guestHref} asChild>
                <Button
                    variant="outline"
                    shape="default"
                    className="rounded-lg"
                    textClassName="font-medium"
                >
                    Continue as Guest
                </Button>
            </Link>
            <FeatureGate name="signIn">
                <Link href={routes.signIn()} asChild>
                    <Pressable
                        role="link"
                        className="min-h-11 items-center justify-center"
                    >
                        <Text className="text-body text-text-secondary">
                            Already have an account?&nbsp;
                            <Text className="text-primary font-semibold">
                                Sign In
                            </Text>
                        </Text>
                    </Pressable>
                </Link>
            </FeatureGate>
        </View>
    );
}
