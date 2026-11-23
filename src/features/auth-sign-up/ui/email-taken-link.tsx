import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function EmailTakenLink({ redirectTo }: { redirectTo: string }) {
    return (
        <FeatureGate name="signIn">
            <Link href={routes.signIn(redirectTo)} replace asChild>
                <Pressable
                    role="link"
                    className="min-h-11 justify-center self-start"
                >
                    <Text className="text-body-sm text-primary-text font-semibold">
                        Sign In
                    </Text>
                </Pressable>
            </Link>
        </FeatureGate>
    );
}
