import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

import { useRedirectTo } from '../model/hooks/use-redirect-to';

export function HaveAccountLink() {
    const redirectTo = useRedirectTo();

    return (
        <FeatureGate name="signIn">
            <Link href={routes.signIn(redirectTo)} replace asChild>
                <Pressable role="link" className="min-h-11 justify-center px-1">
                    <Text className="text-body text-text-secondary">
                        Have an account?{' '}
                        <Text className="text-primary-text font-semibold">
                            Sign In
                        </Text>
                    </Text>
                </Pressable>
            </Link>
        </FeatureGate>
    );
}
