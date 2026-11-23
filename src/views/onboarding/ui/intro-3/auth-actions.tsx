import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function AuthActions() {
    const guestHref = isFeatureEnabled('personalize') ? '/personalize' : '/';

    return (
        <View className="mt-auto gap-2.5">
            <Link href="/sign-up" asChild>
                <Button size="cta">Create an Account</Button>
            </Link>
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
            <Link href="/sign-in" asChild>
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
        </View>
    );
}
