import { Link } from 'expo-router';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function SignInLine() {
    return (
        <FeatureGate name="signIn">
            <View className="flex-row flex-wrap items-center justify-center">
                <Text className="text-secondary text-sm leading-[20px] font-normal tracking-[0.28px]">
                    Already have an account?{' '}
                </Text>
                <Link href={routes.signIn()} replace asChild>
                    <Button
                        variant="link"
                        className="h-auto p-0"
                        textClassName="font-semibold"
                    >
                        Sign In
                    </Button>
                </Link>
            </View>
        </FeatureGate>
    );
}
